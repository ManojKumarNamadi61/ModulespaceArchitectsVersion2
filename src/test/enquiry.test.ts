import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/enquiry";

const valid = {
  fullName: "Asha Rao",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  projectType: "Residential",
  projectLocation: "Hyderabad",
  message: "A private residence on a sloping plot of about one acre.",
};

describe("project enquiry form", () => {
  it("accepts an enquiry without the optional budget and timeline", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("requires full name, email, phone, project type, project location and message", () => {
    const result = enquirySchema.safeParse({});
    expect(result.success).toBe(false);
    if (result.success) return;
    const fields = new Set(result.error.issues.map((issue) => issue.path[0]));
    for (const field of ["fullName", "email", "phone", "projectType", "projectLocation", "message"]) {
      expect(fields.has(field)).toBe(true);
    }
    expect(fields.has("budget")).toBe(false);
    expect(fields.has("timeline")).toBe(false);
  });

  it("rejects an invalid email address", () => {
    expect(enquirySchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
});
