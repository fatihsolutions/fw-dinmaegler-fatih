"use server"
import serverFetch from "@/lib/serverFetch";
import { redirect } from "next/navigation";
import z from "zod";
import { registerFormSchema } from "../lib/schemas";

export default async function registerAction(prevState, formData) {

    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    const validated = registerFormSchema.safeParse({
        name,
        email,
        password
    });

    if (!validated.success) {


        return {
            data: { name, email },
            error: z.flattenError(validated.error).fieldErrors

        }
    }
    try {

        const data = await serverFetch({
            endpoint: "/auth/register",
            method: "POST",
            body: {
                ...validated.data
            }
        })
        console.log(data)


    } catch (error) {
        console.log(error)

        return {

            data: { name, email },
            message: "Kunne ikke oprette brugeren"
        }


    }

    redirect("/login")

}