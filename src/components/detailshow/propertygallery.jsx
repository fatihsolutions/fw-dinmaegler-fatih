'use client'

import { useState, useRef } from "react"

export default function propertyGallery({ home }) {


    const dialogRef = useRef(null)
    const [currentIndex, setCurrentIndex] = useState(0)

    return (
        <>
            <img
                src={`https://dinmaegler.up.railway.app/file-bucket${home.images[0].path}`}
                className="w-full h-125 object-cover cursor-pointer"
                onClick={() => dialogRef.current.showModal()}
                alt="bolig"
            />

            <dialog
                id="property-gallery"
                ref={dialogRef}
                aria-label="Boliggaleri"
                className="text-white m-auto w-[85%] bg-transparent backdrop:bg-black/75"
            >
                <div className="relative w-fit mx-auto">
                    <img
                        src={`https://dinmaegler.up.railway.app/file-bucket${home.images[currentIndex].path}`}
                        className="block w-auto max-w-full max-h-[85vh] object-contain"
                        onClick={() => dialogRef.current.close()}
                        alt="bolig" />
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                        <button className="p-2 border border-amber-400" onClick={() => setCurrentIndex(currentIndex - 1)}
                            disabled={currentIndex === 0}
                        >
                            Forrige

                        </button>
                        <button className="p-2 border border-amber-400" onClick={() => setCurrentIndex(currentIndex + 1)}
                            disabled={currentIndex === home.images.length - 1}
                        >
                            Næste



                        </button>
                    </div>
                </div>
            </dialog>




        </>
    )
}



