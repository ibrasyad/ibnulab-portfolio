/** Reject followed redirects that leave the explicitly selected preview origin. */
export function assertPreviewResponseOrigin(responseUrl, expectedOrigin) {
  const actualOrigin = new URL(responseUrl).origin;
  if (actualOrigin !== expectedOrigin) {
    throw new Error(`Preview smoke request left the selected preview origin (expected ${expectedOrigin}, received ${actualOrigin}).`);
  }
}
