/** Ensure a followed HTTP response remains on the expected site origin. */
export function assertResponseOrigin(responseUrl, expectedOrigin) {
  const actualOrigin = new URL(responseUrl).origin;
  if (actualOrigin !== expectedOrigin) {
    throw new Error(`Smoke request left the expected origin (expected ${expectedOrigin}, received ${actualOrigin}).`);
  }
}
