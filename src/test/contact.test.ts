import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact";

const validEnquiry = {
  name: "Jane Smith",
  email: "jane@example.com",
  company: "Example Co",
  projectType: "New website",
  message: "I need a clear portfolio website for my new studio.",
  trap: "",
};

describe("contact enquiry validation", () => {
  it("accepts a complete enquiry", () => {
    expect(contactSchema.safeParse(validEnquiry).success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    const result = contactSchema.safeParse({ ...validEnquiry, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("requires enough project context to make an enquiry useful", () => {
    const result = contactSchema.safeParse({ ...validEnquiry, message: "Too short" });
    expect(result.success).toBe(false);
  });

  it("rejects a filled spam trap", () => {
    const result = contactSchema.safeParse({ ...validEnquiry, trap: "bot" });
    expect(result.success).toBe(false);
  });
});
