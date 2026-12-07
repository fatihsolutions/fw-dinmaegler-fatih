import Favorites from "../../components/favorites";
import getFavorites from "@/data-access-layer/favorites";
import { cookies } from "next/headers";
import { getSingleHome } from "@/data-access-layer/homes";
export const instant = false;


export default async function FavoritSide() {

    const cookieStore = await cookies()
    const token = cookieStore.get("token")?.value;

    if (!token) {
        return <p className="text-center">Du skal være logget ind</p>
    }
    const favorites = await getFavorites({ token })
    const favoriteHomes = await Promise.all(
        favorites.data.map(async (favorite) => {
            const response = await getSingleHome(favorite.slug);
            return response.data;
        })
    );

    return (
        <>
            <h1 className="font-roboto font-bold text-6xl text-center text-white my-auto leading-48 bg-[#33485C] h-48">Mine FavoritBoliger</h1>
            <Favorites favorites={favoriteHomes} />
        </>

    )
}