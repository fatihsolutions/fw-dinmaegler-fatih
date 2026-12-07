"use server"
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { addFavorite, removeFavorite } from "./favorites";
import { revalidatePath } from "next/cache";

export async function toggleFavorite(homeId, isFavorite) {

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    //kontrollere om brugeren er Logget ind

    if (!token) {
        redirect("/login");
    }

    //tilføjer eller fjerner boligen

    if (isFavorite) {
        await removeFavorite(homeId, token);
    } else {
        await addFavorite(homeId, token);
    }
    revalidatePath("/favoritter");
    return !isFavorite;

}
