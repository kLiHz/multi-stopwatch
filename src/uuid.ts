// Use the Web Crypto API when possible for RFC-4122 v4 UUIDs.
// Fallbacks:
// 1) crypto.randomUUID() if available (native, recommended).
// 2) crypto.getRandomValues() to construct a v4 UUID.
// 3) Math.random() fallback (insecure; extremely old environments).

function hex(bytes: Uint8Array) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function v4(): string {
  // Prefer native randomUUID if available
  if (typeof globalThis !== "undefined" && (globalThis as any).crypto) {
    const c = (globalThis as any).crypto as Crypto;
    if (typeof (c as any).randomUUID === "function") {
      return (c as any).randomUUID();
    }

    // Use getRandomValues to produce a RFC4122-compliant v4 UUID
    if (typeof c.getRandomValues === "function") {
      const bytes = new Uint8Array(16);
      c.getRandomValues(bytes);

      // Per RFC4122 section 4.4, set the four most significant bits of byte 6 to 0100
      bytes[6] = (bytes[6] & 0x0f) | 0x40;
      // Set the two most significant bits of byte 8 to 10
      bytes[8] = (bytes[8] & 0x3f) | 0x80;

      const h = hex(bytes);
      return `${h.substring(0, 8)}-${h.substring(8, 12)}-${h.substring(
        12,
        16
      )}-${h.substring(16, 20)}-${h.substring(20)}`;
    }
  }

  // Last-resort insecure fallback (very old environments or some SSR setups)
  // Not recommended for security-sensitive identifiers.
  const rnd = () =>
    Math.floor((1 + Math.random()) * 0x10000)
      .toString(16)
      .substring(1);
  return (
    rnd() +
    rnd() +
    "-" +
    rnd() +
    "-" +
    "4" +
    rnd().substr(0, 3) +
    "-" +
    ((8 + (Math.random() * 4)) | 0).toString(16) +
    rnd().substr(0, 3) +
    "-" +
    rnd() +
    rnd() +
    rnd()
  );
}

export default v4;