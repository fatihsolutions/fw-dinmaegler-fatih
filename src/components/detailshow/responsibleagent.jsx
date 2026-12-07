export default function ResponsibleAgent({ agent }) {

    return (
        <article className="mt-4">
            <p className="mb-3 text-2xl font-bold">Ansvarlig Mægler</p>
            <div className="flex gap-5">
                <img
                    className="w-70 h-70"
                    src={`https://dinmaegler.up.railway.app/file-bucket${agent.image.path}`} alt="" />
                <div>
                    <h3 className="flex flex-col text-2xl whitespace-nowrap mb-2">{agent.name}</h3>
                    <span className="border-b-2 border-gray-300">{agent.title}</span>

                    <div>
                        {/* <img className="" src="/phone" alt="" /> */}
                        <span>
                            <a className="whitespace-nowrap" href={`tel:{agent.phone}`}>Telefon Nummer{agent.phone}

                            </a>
                        </span>
                    </div>
                    <div>
                        {/* <img className="" src="/mail" alt="" /> */}
                        <span>
                            <a href={`email:{agent.email}`}>{agent.email}</a>
                        </span>
                    </div>


                </div>
            </div>



        </article>
    )
}