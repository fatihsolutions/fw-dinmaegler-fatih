import { getSingleHome } from "@/data-access-layer/homes";
import PropertyHero from "../../../components/detailshow/propertyhero";
import PropertyHeader from "../../../components/detailshow/propertyheader";
import PropertyDetails from "../../../components/detailshow/propertydetails";
import PropertyDescription from "../../../components/detailshow/propertydescription";
import ResponsibleAgent from "../../../components/detailshow/responsibleagent";

export const instant = false

export default async function PropertyPage({ params }) {
    const { slug } = await params;
    const home = await getSingleHome(slug)
    console.log(home)


    return (
        <main>

            <PropertyHero home={home.data} />
            <h1 className="text-center font-bold mb-4">{home.data.type}</h1>
            <PropertyHeader home={home.data} />
            <PropertyDetails home={home.data} />
            <div className="flex w-272 mx-auto"> <PropertyDescription home={home.data} />
                <ResponsibleAgent agent={home.data.agent} /></div>

        </main>
    )

}