const services = [

    {
        icon: "/investment.png",
        heading: "Bestil et Salgstjek",
        paragraph: "Med et din mægler Salgstjek bliver du opdateret på værdien af din bolig"


    },
    {
        icon: "/location.png",
        heading: "74 butikker",
        paragraph: "Hos din Mægler er din bolig til salg i alle vores 74 butikker, som er fordelt rundt om i Danmark"
    },
    {
        icon: "/buy.png",
        heading: "Tilmeld køberkartotek",
        paragraph: "Når du er tilmeldt vores køberkartotek, bliver du kontaktet inden en ny bolig bliver annonceret."
    }

];

export default function AboutSection() {
    return (
        <section className="w-300 mx-auto py-15">
            <div className="grid grid-cols-2 gap-20">
                <img src="/familypicture.png" alt="" />

                <article className="flex flex-col justify-between">
                    <div><h2 className="text-3xl mb-3">Vi har fulgt danskerne hjem i snart 4 årtier</h2>
                        <h3 className="text-xl mb-3">Det synes vi siger noget om os</h3>
                        <p className="leading-7.5">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has normal distribution.
                            <br />It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
                        </p></div>
                    <img src="/funfact.png" className="grid-rows-2" alt="" />
                </article>

                <article className="grid grid-cols-3 gap-10 w-300">
                    {services.map(service => (
                        <div key={service.heading} className="flex gap-4">
                            <img src={service.icon} alt="w-12 h-12" />

                            <div>
                                <h3>{service.heading}</h3>
                                <p>{service.paragraph}</p>
                            </div>



                        </div>
                    ))}
                </article>

            </div>

        </section>
    )
}