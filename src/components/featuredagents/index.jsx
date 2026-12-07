import GridLayout from "../gridlayout";


export default async function FeaturedAgents({ agents }) {



    return (

        <section className="mt-20">
            <header className="text-center w-full">
                <h2 className="text-3xl">Mød Vores Engagerede medarbejdere</h2>
                <p className="text-xl mt-5">Din Mægler er garant for altid veluddannet assistance i dit boligsalg. <br /> Kontakt en af vores medarbejdere.</p>
            </header>

            <GridLayout columns={3}>

                {agents.data.map(agent => (

                    <article className="mt-20" key={agent.id}>
                        <img src={`https://dinmaegler.up.railway.app/file-bucket${agent.image.path}`} alt="" />
                    </article>
                ))}


            </GridLayout>

            <button
                className=" mx-auto mt-6 mb-10 bg-[#162A41] flex justify-center text-white px-8 py-3 shrink-0">Se Alle Mæglere
            </button>
        </section>

    )
}