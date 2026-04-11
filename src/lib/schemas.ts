import { z } from "zod";

export const basicInfoSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  whatsapp: z.string().min(10, "Valid WhatsApp number is required"),
  linkedin: z.union([z.literal(""), z.string().url("Must be a valid URL")]).optional().nullable().transform(val => val || ""),
  college: z.string().min(2, "College name is required"),
  department: z.string().min(2, "Department is required"),
  year: z.string().min(1, "Year is required"),
});

export const roleSelectionSchema = z.object({
  role: z.enum(["Technical", "Operations", "Management"], {
    message: "Please select a role to continue",
  }),
});

export const technicalExperienceSchema = z.object({
  github: z.union([z.literal(""), z.string().url("Must be a valid URL")]).optional().nullable().transform(val => val || ""),
  languages: z.string().min(10, "Please provide more detail"),
  mlExperience: z.string().min(1, "Please select an option"),
  dbExperience: z.string().min(1, "Please select an option"),
});

export const operationsExperienceSchema = z.object({
  schools: z.string().min(10, "Please list at least a few schools"),
  eventExperience: z.string().min(1, "Please select an option"),
  logistics: z.string().min(1, "Please select an option"),
  communicationStyle: z.string().min(10, "Please provide more detail"),
});

export const managementExperienceSchema = z.object({
  tracking: z.string().min(10, "Please provide more detail"),
  cetExperience: z.string().min(1, "Please select an option"),
  teachingExperience: z.string().min(1, "Please select an option"),
  measureSuccess: z.string().min(10, "Please provide more detail"),
});

export const behavioralSchema = z.object({
  q1: z.string().min(20, "Please provide a more detailed answer using the STAR format"),
  q2: z.string().min(20, "Please provide a more detailed answer using the STAR format"),
  q3: z.string().min(20, "Please provide a more detailed answer using the STAR format"),
});

export const competenciesSchema = z.object({
  c1: z.coerce.number().min(1).max(5),
  c2: z.coerce.number().min(1).max(5),
  c3: z.coerce.number().min(1).max(5),
  c4: z.coerce.number().min(1).max(5),
  c5: z.coerce.number().min(1).max(5),
});

export const commitmentSchema = z.object({
  whyJoin: z.string().min(20, "Please provide more detail").max(1000),
  biggestStrength: z.string().min(10, "Please provide more detail"),
  needsImprovement: z.string().min(10, "Please provide more detail"),
  hours: z.string().min(1, "Please select an option"),
  confirmations: z.array(z.string()).length(2, "You must agree to all commitments to proceed"),
});

export const fullApplicationSchema = z.object({
  basic: basicInfoSchema,
  role: roleSelectionSchema,
  experience: z.any(),
  behavioral: behavioralSchema,
  competencies: competenciesSchema,
  commitment: commitmentSchema,
}).superRefine((data, ctx) => {
  const role = data.role?.role;
  let expSchema;
  if (role === "Technical") expSchema = technicalExperienceSchema;
  else if (role === "Operations") expSchema = operationsExperienceSchema;
  else if (role === "Management") expSchema = managementExperienceSchema;
  
  if (expSchema) {
    const result = expSchema.safeParse(data.experience);
    if (!result.success) {
      result.error.issues.forEach((issue) => {
        ctx.addIssue({
          ...issue,
          path: ["experience", ...issue.path],
        });
      });
    }
  }
});

export type ApplicationData = z.infer<typeof fullApplicationSchema>;
