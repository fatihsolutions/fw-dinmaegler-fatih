"use server";
import { loginFormSchema } from "@/lib/schemas";
import serverFetch from "@/lib/serverFetch";
import { redirect } from "next/navigation";
import z from "zod";
import { cookies } from "next/headers";
export default async function loginAction(prevState, formData) {


    const { email, password } = Object.fromEntries(formData);

    const validated = loginFormSchema.safeParse({ email, password });
    if (!validated.success) {
        return {

            email,
            password,
            error: z.flattenError(validated.error).fieldErrors
        };
    }


    try {

        const data = await serverFetch({

            endpoint: "/auth/login",
            method: "POST",
            body: {
                ...validated.data
            }


        })
        console.log(data)
        const cookieStore = await cookies();
        cookieStore.set("token", data.user.accessToken, {
            maxAge: 3600,
            sameSite: "strict",
            httpOnly: true,
        });
    } catch (error) {
        console.log(error)


    }




    redirect("/admin");

}