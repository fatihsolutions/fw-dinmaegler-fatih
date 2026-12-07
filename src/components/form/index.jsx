"use client";

import { useEffect, useState } from "react";


export default function Form({ homes, filteredHomes, setFilteredHomes }) {

    const [type, setType] = useState("");
    const [price, setPrice] = useState(10000000);

    useEffect(function () {

        setFilteredHomes(homes.filter(home =>
            (type === "" || home.type === type) &&
            home.price <= price
        ));
    }, [type, price, homes])

    return (

        <div>




            <div className="mb-2 mt-10 w-300 mx-auto">


                <div className="grid grid-cols-2 grid-rows-3">
                    <h2 className="col-span-2 font-bold">Søg efter dit drømmehus</h2>
                    <p className="col-1">Ejendomstype</p>
                    <p className="col-2"></p>
                    <select name="type"
                        aria-placeholder="EjendomsType"
                        value={type}
                        onChange={(event) => setType(event.target.value)}
                        className="flex border border-gray-300 px-4 py-3">
                        <option value="Villa">Villa</option>
                        <option value="EjerLejlighed">Ejerlejlighed</option>
                    </select>
                    <div className="flex flex-col">
                        <label htmlFor="Price">Pris-interval</label>
                        <input type="range"
                            id="price"
                            name="price"
                            value={price}
                            min={0}
                            max={10000000}
                            onChange={(event) => setPrice(Number(event.target.value))}
                            step={100000}
                            className="w-full accent-[#162A41] cursor-pointer"


                        />


                    </div>



                </div>
            </div>

        </div >
    )
}