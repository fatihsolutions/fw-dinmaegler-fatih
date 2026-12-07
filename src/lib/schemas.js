import z, { email } from "zod";


export const newsletterFormSchema = z.object({
    name: z.string().min(4, "Navnet er for kort,"),
    email: z.email("det' ik' en email")
});

export const registerFormSchema = z.object({
    name: z.string().trim().min(1, "indtast dit navn"),
    email: z.email("Indtast en gyldig email"),
    password: z.string().min(6, "minmum 6 tegn ")
})

export const loginFormSchema = z.object({

    email: z.email("indtast en gyldig email"),
    password: z.string().min(4, "Din adgangskode skal være mindst 4 tegn"),
});