export type PushSubscriptionData = {
  endpoint: string;
  keys: { p256dh: string; auth: string };
};

const PUSH_HOSTS = ["fcm.googleapis.com", "updates.push.services.mozilla.com"];
const PUSH_HOST_SUFFIXES = [".push.apple.com", ".notify.windows.com"];

/** Hanya layanan push resmi, supaya server tidak bisa disuruh memanggil alamat sembarangan. */
function isPushEndpoint(value: string): boolean {
  if (!URL.canParse(value)) return false;
  const { protocol, hostname, port } = new URL(value);
  return (
    protocol === "https:" &&
    port === "" &&
    (PUSH_HOSTS.includes(hostname) || PUSH_HOST_SUFFIXES.some((s) => hostname.endsWith(s)))
  );
}

export function parsePushSubscription(input: unknown): PushSubscriptionData | null {
  const sub = input as Partial<PushSubscriptionData> | null;
  const endpoint = sub?.endpoint;
  const p256dh = sub?.keys?.p256dh;
  const auth = sub?.keys?.auth;
  if (typeof endpoint !== "string" || endpoint.length > 2048 || !isPushEndpoint(endpoint)) return null;
  if (typeof p256dh !== "string" || !/^[\w-]{80,100}=*$/.test(p256dh)) return null;
  if (typeof auth !== "string" || !/^[\w-]{20,30}=*$/.test(auth)) return null;
  return { endpoint, keys: { p256dh, auth } };
}
