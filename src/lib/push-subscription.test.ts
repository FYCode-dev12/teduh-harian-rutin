import { describe, expect, it } from "vitest";
import { parsePushSubscription } from "./push-subscription";

const keys = { p256dh: "B".repeat(87), auth: "a".repeat(22) };

describe("parsePushSubscription", () => {
  it.each(["https://fcm.googleapis.com/fcm/send/x", "https://web.push.apple.com/x"])("menerima %s", (endpoint) => {
    expect(parsePushSubscription({ endpoint, expirationTime: null, keys })).toEqual({ endpoint, keys });
  });
  it.each([
    "http://fcm.googleapis.com/x",
    "https://localhost/x",
    "https://169.254.169.254/x",
    "https://fcm.googleapis.com.jahat.test/x",
    "https://fcm.googleapis.com:8443/x",
    "https://jahatpush.apple.com/x",
    "bukan url",
  ])("menolak %s", (endpoint) => {
    expect(parsePushSubscription({ endpoint, keys })).toBeNull();
  });
  it("menolak bentuk yang salah", () => {
    expect(parsePushSubscription(null)).toBeNull();
    expect(parsePushSubscription({ endpoint: "https://web.push.apple.com/x" })).toBeNull();
    expect(parsePushSubscription({ endpoint: "https://web.push.apple.com/x", keys: { ...keys, auth: "!" } })).toBeNull();
  });
});
