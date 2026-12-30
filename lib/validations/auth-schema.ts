import { getTranslation } from "@/dictionaries/translations";
import { z } from "zod";

export const createRegisterSchema = (language: "bn" | "en") => {
  const t = getTranslation(language);

  return z.object({
    name: z.string().trim().min(2, t.auth.validation.nameMin),

    email: z
      .string()
      .trim()
      .pipe(
        z.email({
          error: t.auth.validation.emailInvalid,
        }),
      ),

    password: z.string().min(6, t.auth.validation.passwordMin),

    phone: z.string().regex(/^01[3-9]\d{8}$/, t.auth.validation.phoneInvalid),

    storeName: z.string().trim().min(2, t.auth.validation.storeNameMin),
  });
};

export type RegisterFormValues = z.infer<
  ReturnType<typeof createRegisterSchema>
>;
