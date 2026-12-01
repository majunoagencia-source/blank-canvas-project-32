export async function verifyStripeSignature(
  payload: string,
  header: string,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): Promise<boolean> {
  const parts = header.split(",").map((part) => part.trim());
  const timestamp = parts.find((p) => p.startsWith("t="))?.slice(2);
  if (!timestamp || !/^\d+$/.test(timestamp) || Math.abs(nowSeconds - Number(timestamp)) > 300)
    return false;
  const signatures = parts
    .filter((p) => p.startsWith("v1="))
    .map((p) => p.slice(3))
    .filter((p) => /^[a-f0-9]{64}$/i.test(p));
  if (!signatures.length) return false;
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const expected = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, encoder.encode(timestamp + "." + payload)),
  );
  return signatures.some((signature) => {
    let mismatch = 0;
    for (let i = 0; i < expected.length; i++)
      mismatch |= (expected[i] ?? 0) ^ parseInt(signature.slice(i * 2, i * 2 + 2), 16);
    return mismatch === 0;
  });
}
export async function limitedBody(request: Request, maxBytes = 1048576): Promise<string> {
  if (Number(request.headers.get("content-length") ?? 0) > maxBytes)
    throw new Error("Payload too large");
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      size += value.length;
      if (size > maxBytes) {
        await reader.cancel();
        throw new Error("Payload too large");
      }
      chunks.push(value);
    }
  }
  const joined = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    joined.set(chunk, offset);
    offset += chunk.length;
  }
  return new TextDecoder().decode(joined);
}
