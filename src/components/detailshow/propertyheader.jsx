'use client'

import { useState, useRef } from "react";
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
    const floorplanRef = useRef(null)
    const locationRef = useRef(null)
    const number = home.price

    const houseprice = new Intl.NumberFormat
        ("da-DK", { style: "currency", currency: "DKK" }).format(number,)

    return (
        <article className="grid gap-10 w-277 mx-auto grid-cols-3 items-center pb-4 border-b">
            <div className="font-bold"> <p>{home.address1}</p>
                <span>{home.address2}</span>
                <span>{home.postalcode}</span>
            </div>
            <div className="gap-4 flex">
                <dialog ref={floorplanRef}
                    aria-label="Boligens placering"
                    className="m-auto w-[85%] bg-transparent backdrop:bg-black/75">
                    <img
                        src={`https://dinmaegler.up.railway.app/file-bucket${home.floorplan.path}`}
                        className="m-auto block w-auto max-w-full max-h-[85vh] object-contain"
                        onClick={() => floorplanRef.current.close()}
                        alt="plantegning" />
                </dialog>
                <button
                    type="button"
                    onClick={() => document.getElementById("property-gallery")?.showModal()

                    }
                    aria-label="Vis-galleri"
                ><img src="/galleri.png" alt="" /></button>

                <button
                    type="button"
                    onClick={() => floorplanRef.current.showModal()}
                    aria-label="Vis plantegning"

                ><img src="/plantegning.png" alt="" /></button>

                <dialog ref={locationRef}
                    aria-label="Boligens placering"
                    className="m-auto w-[85%] bg-transparent backdrop:bg-black/75">
                    <iframe
                        src={`https://maps.google.com/maps?q=${home.lat},${home.long}&z=15&output=embed`}
                        className="block w-full h-[85vh] object-contain"
                        alt="kort" />

                </dialog>
                <button
                    type="button"
                    onClick={() => locationRef.current.showModal()}
                    aria-label="vis Kort">
                    <img src="/kort.png" alt="" />
                </button>



                <button
                    type="button"
                    onClick={() => handleFavorite(home.id)}
                    disabled={pending}
                    aria-pressed={isFavorite}>

                    <img src="/favorit.png" alt="" />

                </button>
            </div>

            <div>
                <p className="font-bold">kr.{houseprice}</p>
            </div>

        </article>


    )

}