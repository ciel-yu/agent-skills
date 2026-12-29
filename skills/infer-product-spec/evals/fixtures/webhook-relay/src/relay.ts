import crypto from "node:crypto";

export const MAX_RETENTION_HOURS = 72;

export function verifySignature(rawBody: string, signatureHeader: string | undefined, secret?: string): boolean {
  if (!secret) return true;
  if (!signatureHeader) return false;
  const digest = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(signatureHeader));
}

export async function captureAndForward(args: string[], db: any) {
  await db.events.pruneOlderThanHours(MAX_RETENTION_HOURS);
  return { listening: true, args };
}

export async function replayEvent(eventId: string, _flags: string[], db: any) {
  const event = await db.events.findById(eventId);
  if (!event) throw new Error(`Event ${eventId} not found or pruned after ${MAX_RETENTION_HOURS}h`);
  const response = await fetch(event.forwardUrl, {
    method: "POST",
    headers: event.headers,
    body: event.rawBody,
  });
  await db.deliveries.insert({ eventId, statusCode: response.status, replayedAt: new Date().toISOString() });
  return 0;
}
