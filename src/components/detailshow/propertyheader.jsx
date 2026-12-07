'use client'

import { useState } from "react";
import { toggleFavorite } from "../../data-access-layer/favorite-action";

export default function PropertyHeader({
    home,
    initialIsFavorite = false

}) {
    const [isFavorite, setIsFavorite] =
        useState(initialIsFavorite)

    const [pending, setPending] = useState(false);

    async function handleFavorite(homeId) {
        setPending(true);

        try {
            const result = await toggleFavorite(
                homeId,
                isFavorite
            );

            setIsFavorite(result);
        } finally {
            setPending(false)
        }

        console.log("valgt bolig:", homeId)
    }

    return (
        <article className="grid gap-10 w-277 mx-auto grid-cols-3 items-center pb-4 border-b">
            <div className="font-bold"> <p>{home.address1}</p>
                <span>{home.address2}</span>
                <span>{home.postalcode}</span>
            </div>
            <div className="gap-4 flex">
                <img src="/galleri.png" alt="" />
                <img src="/plantegning.png" alt="" />
                <img src="/kort.png" alt="" />

                <button
                    type="button"
                    onClick={() => handleFavorite(home.id)}
                    disabled={pending}
                    aria-pressed={isFavorite}>

                    <img src="/favorit.png" alt="" />

                </button>
            </div>

            <div>
                <p className="font-bold">kr. {home.cost}</p>
            </div>

        </article>


    )

}