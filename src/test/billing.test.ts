import { afterEach, describe, expect, it, vi } from "vitest";
import { webcrypto } from "node:crypto";
import { TextEncoder, TextDecoder } from "node:util";
import { verifyStripeSignature, limitedBody } from "../../edge/base-billing/signature";
afterEach(() => vi.unstubAllGlobals());
async function sign(payload: string, time: number) {
  vi.stubGlobal("crypto", webcrypto);
  vi.stubGlobal("TextEncoder", TextEncoder);
  vi.stubGlobal("TextDecoder", TextDecoder);
  const key = await webcrypto.subtle.importKey(
    "raw",
    new TextEncoder().encode("whsec_test"),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const digest = await webcrypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(time + "." + payload),
  );
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
describe("Assinatura de eventos de pagamento", () => {
  it("aceita o corpo original e recusa corpo alterado ou assinatura falsa", async () => {
    const raw = '{"id":"evt_test"}';
    const hash = await sign(raw, 1000);
    expect(await verifyStripeSignature(raw, `t=1000,v1=${hash}`, "whsec_test", 1001)).toBe(true);
    expect(await verifyStripeSignature(raw + " ", `t=1000,v1=${hash}`, "whsec_test", 1001)).toBe(
      false,
    );
    expect(
      await verifyStripeSignature(raw, `t=1000,v1=${"0".repeat(64)}`, "whsec_test", 1001),
    ).toBe(false);
  });
  it("recusa replay fora da tolerância e suporta rotação de assinaturas", async () => {
    const hash = await sign("evento", 1000);
    expect(await verifyStripeSignature("evento", `t=1000,v1=${hash}`, "whsec_test", 1400)).toBe(
      false,
    );
    expect(
      await verifyStripeSignature(
        "evento",
        `t=1000,v1=${"0".repeat(64)},v1=${hash}`,
        "whsec_test",
        1001,
      ),
    ).toBe(true);
    expect(await verifyStripeSignature("evento", "t=abc,v1=x", "whsec_test", 1001)).toBe(false);
  });
  it("limita payload pelo tamanho real, mesmo sem Content-Length", async () => {
    vi.stubGlobal("TextDecoder", TextDecoder);
    const request = new Request("https://example.invalid", {
      method: "POST",
      body: "payload muito grande",
    });
    await expect(limitedBody(request, 4)).rejects.toThrow("Payload too large");
  });
});
