// Brand-specific module: VIP list sign-up. Front-end only for now.
// Replace the body of this ONE function to connect a real provider (the VIP section is currently removed from the page).

export type SubscribeResult = { ok: true } | { ok: false; error: string };

export async function subscribeToNewsletter(email: string, consent: boolean): Promise<SubscribeResult> {
  if (!consent) return { ok: false, error: "Please tick the box to agree to receive emails." };
  // Stub: simulate a network request. Nothing is stored or sent.
  await new Promise((resolve) => setTimeout(resolve, 700));
  if (email.toLowerCase().endsWith("@fail.test")) return { ok: false, error: "Something went wrong. Please try again." };
  return { ok: true };
}
