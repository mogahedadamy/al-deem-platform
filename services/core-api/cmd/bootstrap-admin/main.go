// bootstrap-admin grants an existing, verified external identity its first
// administrative role. Run explicitly from a trusted deployment environment.
package main

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"log"
	"os"
	"strings"
	"time"

	_ "github.com/jackc/pgx/v5/stdlib"
)

func main() {
	if len(os.Args) != 3 || os.Args[1] == "" || os.Args[2] == "" {
		log.Fatal("usage: bootstrap-admin <ZITADEL user ID> <verified email>")
	}
	issuer := strings.TrimRight(os.Getenv("OIDC_ISSUER"), "/")
	databaseURL := os.Getenv("DATABASE_URL")
	if issuer == "" || databaseURL == "" {
		log.Fatal("OIDC_ISSUER and DATABASE_URL are required")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancel()
	db, err := sql.Open("pgx", databaseURL)
	if err != nil {
		log.Fatal("database configuration is invalid")
	}
	defer db.Close()
	tx, err := db.BeginTx(ctx, nil)
	if err != nil {
		log.Fatal("database connection failed")
	}
	defer tx.Rollback()
	var profileID string
	err = tx.QueryRowContext(ctx, `SELECT p.id FROM external_identities e
		JOIN profiles p ON p.id = e.profile_id
		WHERE e.issuer = $1 AND e.subject = $2 AND lower(p.email) = lower($3) AND p.status = 'active'`,
		issuer, os.Args[1], os.Args[2]).Scan(&profileID)
	if errors.Is(err, sql.ErrNoRows) {
		log.Fatal("active identity not found; sign in once and verify the issuer, user ID and email")
	}
	if err != nil {
		log.Fatal("could not look up identity")
	}
	result, err := tx.ExecContext(ctx, `INSERT INTO user_roles (user_id, role_id, assigned_by)
		SELECT $1, id, $1 FROM roles WHERE key = 'system_admin'
		ON CONFLICT (user_id, role_id) DO NOTHING`, profileID)
	if err != nil {
		log.Fatal("could not assign administrator role")
	}
	inserted, err := result.RowsAffected()
	if err != nil {
		log.Fatal("could not verify role assignment")
	}
	if inserted == 0 {
		var exists bool
		err = tx.QueryRowContext(ctx, `SELECT EXISTS (SELECT 1 FROM user_roles ur JOIN roles r ON r.id = ur.role_id WHERE ur.user_id = $1 AND r.key = 'system_admin')`, profileID).Scan(&exists)
		if err != nil || !exists {
			log.Fatal("administrator role is missing from database")
		}
	} else {
		_, err = tx.ExecContext(ctx, `INSERT INTO audit_logs (actor_id, action, resource_type, resource_id, new_values)
			VALUES ($1, 'role.bootstrap', 'profile', $1::uuid::text, '{"role":"system_admin"}'::jsonb)`, profileID)
		if err != nil {
			log.Fatal("could not record administrator assignment")
		}
	}
	if err := tx.Commit(); err != nil {
		log.Fatal("could not commit administrator assignment")
	}
	fmt.Println("Administrator role confirmed for the specified identity.")
}
