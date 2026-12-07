import getHomes from "@/data-access-layer/homes"
import SearchClient from "../../components/search";

export default async function Boliger() {
    const homes = await getHomes();

    return (
        <main className="">

            <h1 className="font-roboto font-bold text-6xl text-center text-white my-auto leading-48 bg-[#33485C] h-48">Boliger til salg</h1>
            <SearchClient homes={homes.data} />
        </main>


    )
}