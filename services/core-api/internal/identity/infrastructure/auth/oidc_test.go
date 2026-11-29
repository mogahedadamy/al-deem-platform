package auth

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestHasAudience(t *testing.T) {
	tests := []struct {
		name     string
		raw      string
		expected string
		want     bool
	}{
		{name: "single audience", raw: `"core-api"`, expected: "core-api", want: true},
		{name: "multiple audiences", raw: `["account","core-api"]`, expected: "core-api", want: true},
		{name: "wrong audience", raw: `["learn"]`, expected: "core-api", want: false},
		{name: "missing audience", raw: ``, expected: "core-api", want: false},
		{name: "malformed audience", raw: `{}`, expected: "core-api", want: false},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			if got := hasAudience(json.RawMessage(tt.raw), tt.expected); got != tt.want {
				t.Fatalf("hasAudience(%q, %q) = %v, want %v", tt.raw, tt.expected, got, tt.want)
			}
		})
	}
}

func TestValidateClient(t *testing.T) {
	for _, tt := range []struct {
		name, setting, azp, client string
		allow                      bool
	}{
		{"authorized party", "101, 202", "202", "", true},
		{"client claim", "101,202", "", "101", true},
		{"matching claims", "101,202", "101", "101", true},
		{"conflicting claims", "101,202", "101", "202", false},
		{"unknown client", "101,202", "201", "", false},
		{"unconfigured", "", "learn", "", false},
		{"missing client", "101,202", "", "", false},
		{"empty entry", "101,", "101", "", false},
		{"wildcard", "101,*", "101", "", false},
	} {
		t.Run(tt.name, func(t *testing.T) {
			if got := validateClient(tt.setting, tt.azp, tt.client) == nil; got != tt.allow {
				t.Fatalf("accepted = %v, want %v", got, tt.allow)
			}
		})
	}
}

func TestUserInfoBindsVerifiedEmailToTokenSubject(t *testing.T) {
	for _, tc := range []struct {
		name, subject  string
		verified, want bool
	}{
		{"verified subject", "42", true, true}, {"other subject", "43", true, false}, {"unverified email", "42", false, false},
	} {
		t.Run(tc.name, func(t *testing.T) {
			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				if r.Header.Get("Authorization") != "Bearer test-token" {
					t.Error("missing token")
				}
				json.NewEncoder(w).Encode(map[string]any{"sub": tc.subject, "email": "student@example.test", "email_verified": tc.verified})
			}))
			defer server.Close()
			a := oidcAuth{issuer: server.URL, userinfoURI: server.URL + "/userinfo"}
			claims := tokenClaims{Sub: "42"}
			err := a.loadUserInfo(context.Background(), "test-token", &claims)
			if (err == nil) != tc.want || (claims.Email != "") != tc.want {
				t.Errorf("unexpected result: %v", err)
			}
		})
	}
}
