import { describe, expect, it } from "vitest";

import { contactSubmissionSchema } from "@/lib/contact-schema";

const validSubmission = {
  name: "Bitra Yagna Narayana",
  email: "yagnanarayanabitra@gmail.com",
  message: "I would like to get in touch.",
  website: "",
};

describe("contact submission validation", () => {
  it("accepts the supplied contact details", () => {
    expect(contactSubmissionSchema.safeParse(validSubmission).success).toBe(true);
  });

  it("rejects malformed email addresses", () => {
    expect(contactSubmissionSchema.safeParse({ ...validSubmission, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects empty names and messages", () => {
    expect(contactSubmissionSchema.safeParse({ ...validSubmission, name: " " }).success).toBe(false);
    expect(contactSubmissionSchema.safeParse({ ...validSubmission, message: " " }).success).toBe(false);
  });

  it("rejects messages longer than 2,000 characters", () => {
    expect(contactSubmissionSchema.safeParse({ ...validSubmission, message: "x".repeat(2001) }).success).toBe(false);
  });
});