"use client"
import { useState } from "react";
import Form from "../form";
import FeaturedHomes from "../featuredhomes"


export default function SearchClient({ homes }) {

    const [filteredHomes, setFilteredHomes] = useState(homes);


    return (
        <>
            <Form
                homes={homes}
                setFilteredHomes={setFilteredHomes}
                filteredHomes={filteredHomes}
            />

            <FeaturedHomes filteredHomes={filteredHomes} />

        </>

    )
}