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
