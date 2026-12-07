import FeaturedAgents from "@/components/featuredagents"
import getAgents from "@/data-access-layer/agents"

export default async function Medarbejdere() {

    const agents = await getAgents()

    return (
        <main>
            <h1 className="font-roboto font-bold text-6xl text-center text-white my-auto leading-48 bg-[#33485C] h-48">Medarbejdere i Roskilde</h1>
            <FeaturedAgents agents={agents} />
        </main>

    )
}