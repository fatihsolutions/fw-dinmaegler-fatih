import serverFetch from "@/lib/serverFetch"


export default async function getFavorites({ token }) {

    const favorites = await serverFetch({
        endpoint: "/favorites",
        method: "GET",

        authorization: `Bearer ${token}`


    });

    return favorites

}

export async function addFavorite(homeId, token) {

    const favorites = await serverFetch({

        endpoint: `/favorites/add/${homeId}`,
        method: "POST",
        authorization: `Bearer ${token}`


    });

    return favorites

}

export async function removeFavorite(homeId, token) {

    const favorites = await serverFetch({

        endpoint: `/favorites/remove/${homeId}`,
        method: "DELETE",

        authorization: `Bearer ${token}`


    });
    return favorites

}