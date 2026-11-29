// Single-tenant login deployment. Forward only the two configured host names.
function httpsHost(value: string | undefined) {
  if (!value) throw new Error("Missing login origin");
  const origin = new URL(value);
  if (origin.protocol !== "https:" || origin.origin !== value) throw new Error("Expected an HTTPS origin");
  return origin.host;
}

export function getInstanceHost(_headers: Headers) { return httpsHost(process.env.ZITADEL_API_URL); }
export function getPublicHost(_headers: Headers) { return httpsHost(process.env.LOGIN_PUBLIC_ORIGIN); }
export function getPublicHostWithProtocol(headers: Headers) { return "https://" + getPublicHost(headers); }
