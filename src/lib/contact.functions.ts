import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { contactSchema } from "./contact";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name: data.name,
      email: data.email,
      company: data.company,
      project_type: data.projectType,
      message: data.message,
    });

    if (error) {
      console.error("Contact submission insert failed", error.message);
      return { ok: false as const };
    }

    if (data.trap) return { ok: true as const };

    const result = await notifyOwner(
      {
        subject: "New portfolio enquiry",
        text: `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || "Not provided"}\nProject type: ${data.projectType}\n\n${data.message}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `portfolio-contact-${id}`,
      },
    );

    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
