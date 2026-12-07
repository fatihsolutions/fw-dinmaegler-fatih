"use client";

import { useState } from "react";
import { toggleFavorite } from "../../data-access-layer/favorite-action";


export default function Favorites({ favorites }) {
    const [pending, setPending] = useState(false)

    async function handleRemoveFavorite(homeId) {
        setPending(true)

        try {
            await toggleFavorite(homeId, true)


        }
        finally {
            setPending(false)
        }


    }


    console.log(favorites)
    return (
        <div className="py-20 px-6">
            {favorites.map((favorite) => (
                <article
                    key={favorite.id}
                    className="grid grid-cols-4 gap-6 border border-gray-200 bg-white p-6 shadow-lg">

                    <div className="aspect-[282/137];">
                        {favorite.images?.[0]?.path && (< img
                            src={`https://dinmaegler.up.railway.app/file-bucket${favorite.images?.[0]?.path}`} alt=""
                            className="aspect-282/137 object-cover overflow-hidden"
                        />
                        )}

                    </div>


                    <div className="flex flex-col gap-2">
                        <h3 className="font-bold">{favorite.address1}</h3>
                        <span className="text-sm">{favorite.postalcode} {favorite.city}</span>
                        <span className="text-sm">{favorite.type}  • Ejerudgift {favorite.cost}</span>
                    </div>
                    {/* //boligoplysninger */}
                    <div className="flex items-start gap-2 text-sm">
                        <span className="w-6 h-6 items-center justify-center bg-emerald-500 text-white text-center">{favorite.energylabel}</span>
                        <span>{favorite.rooms} • </span>
                        <span>{favorite.livingspace}m²</span>
                    </div>

                    <div className="flex flex-col gap-4">
                        <p>{favorite.price.toLocaleString("da-DK")}</p>
                        <button
                            type="button"
                            onClick={() => handleRemoveFavorite(favorite.id)}
                            disabled={pending}
                            className="bg-[#162A41] w-52 h-15 px-5 py-3 text-sm text-white">Fjern fra favoritter</button>

                    </div>

                </article>
            ))}
        </div >

    )

}