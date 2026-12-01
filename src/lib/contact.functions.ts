import { createServerFn } from "@tanstack/react-start";

import { contactSubmissionSchema } from "./contact-schema";

export const submitContactSubmission = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website?.trim()) return { success: true };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      email: data.email,
      message: data.message,
    });

    if (error) {
      console.error("Contact request could not be saved.", error.code ?? "unknown");
      throw new Error("Unable to send your message right now. Please try again.");
    }

    return { success: true };
  });