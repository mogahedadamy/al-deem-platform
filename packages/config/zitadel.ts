// Server-side OIDC parameters shared by the three Auth.js clients.
export function authorizationParams(projectId = process.env.ZITADEL_API_PROJECT_ID) {
  const scopes = ["openid", "email", "profile", "offline_access"];
  if (projectId) {
    if (!/^\d+$/.test(projectId)) throw new Error("ZITADEL_API_PROJECT_ID must be a numeric project ID");
    scopes.push(`urn:zitadel:iam:org:project:id:${projectId}:aud`);
  }
  return { scope: scopes.join(" "), ui_locales: "ar" };
}

export function refreshRequest(clientId: string, clientSecret: string, refreshToken: string) {
  const headers = new Headers({ "Content-Type": "application/x-www-form-urlencoded" });
  const body = new URLSearchParams({ grant_type: "refresh_token", refresh_token: refreshToken });
  if (clientSecret) {
    const encode = (value: string) => new URLSearchParams([["", value]]).toString().slice(1);
    const credentials = Buffer.from(encode(clientId) + ":" + encode(clientSecret)).toString("base64");
    headers.set("Authorization", "Basic " + credentials);
  } else {
    body.set("client_id", clientId);
  }
  return { method: "POST", headers, body, cache: "no-store" } as const;
}
