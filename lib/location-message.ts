/** Builds the "here I am" text on the device. Coordinates are rounded to ~1 m and validated. */
export function locationMessage(lat: number, lng: number, accuracyM?: number): string {
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    throw new Error("Invalid coordinates");
  }
  const la = lat.toFixed(5);
  const ln = lng.toFixed(5);
  const acc = accuracyM && Number.isFinite(accuracyM) ? ` (accurate to about ${Math.round(accuracyM)} m)` : "";
  return `I am here at the Magh Mela${acc}: https://www.google.com/maps?q=${la},${ln}`;
}

/** "Our camp" text the visitor can send to family. Built on the device from a validated camp. */
export function campMessage(lat: number, lng: number, label: string): string {
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    throw new Error("Invalid coordinates");
  }
  const where = label ? ` (${label})` : "";
  return `Our camp at the Magh Mela${where}: https://www.google.com/maps?q=${lat.toFixed(5)},${lng.toFixed(5)}`;
}

/**
 * `sms:` link with the message pre-filled; the visitor picks the recipient in their SMS app.
 * `sms:?&body=` opens the composer on both Android and iOS. SMS needs no mobile data.
 */
export function smsHref(body: string): string {
  return `sms:?&body=${encodeURIComponent(body.slice(0, 600))}`;
}
