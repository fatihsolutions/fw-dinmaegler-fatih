"use server";

import serverFetch from "@/lib/serverFetch";
import z from "zod";

export default async function newsletterAction(prevState, formData) {


    const email = formData.get("email");
    const schema = z.object({


        email: z.email("Det' IK' EN EMAIL, DIN NØD!!")
    });

    const validated = schema.safeParse({ email });
    console.log("error: ", validated.error);

    if (!validated.success) {
        return {
            email,
            error: z.flattenError(validated.error).fieldErrors
        }
    }
    try {
        const subscriber = await serverFetch({
            endpoint: "/subscribers",
            method: "POST",
            body: { ...validated.data }
        });
        console.log(subscriber)

    } catch (error) {
        console.log(error)
        return {

            email: validated.data.email,
            message: "Noget gik galt, prøv igen. "
        }
    }
    //sende data til api send tak besked ... 
    return {

        email: "",
        message: "Tak for din tilmelding..."
    }

}




