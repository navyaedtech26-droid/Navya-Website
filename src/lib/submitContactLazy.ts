import type { ContactInput, SubmitResult } from "@/services/contact";

/**
 * Submit a contact inquiry, loading the contact service on demand.
 *
 * services/contact pulls in the whole @supabase/supabase-js SDK. Importing it
 * statically from the contact form and the navbar's consultation modal put
 * that SDK in the entry chunk of every public page; loading it at submit time
 * keeps it off the first-load path. A failed chunk load (flaky connection,
 * or a stale tab after a deploy) comes back as an ordinary error result
 * instead of leaving the form stuck on "sending".
 */
export async function submitContactLazy(
  input: ContactInput,
  token?: string
): Promise<SubmitResult> {
  let submitContact: (typeof import("@/services/contact"))["submitContact"];
  try {
    ({ submitContact } = await import("@/services/contact"));
  } catch {
    return {
      ok: false,
      error: "We couldn't reach the server. Check your connection and try again.",
    };
  }
  return submitContact(input, token);
}
