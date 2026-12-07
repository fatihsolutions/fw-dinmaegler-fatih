export default function Hero() {
    return (
        <div className="relative">
            <img src="/storthus.png" alt="" className="bg-cover w-full h-174" />

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <h1 className="w-full text-5xl text-white text-center">Søg efter din drømmebolig</h1>
                <form className="pl-4 pt-4 pr-4 flex flex-col w-230 mt-14 h-50.5 bg-white" action="">
                    <h2><span className="underline">Søg</span> blandt 158 boliger til salg i 74 butikker</h2>

                    <div className="mt-5 flex flex-col">
                        <label>Hvad skal din næste bolig indeholde</label>

                        <div className="flex gap-4">
                            <input type="text" placeholder="Søg på fx. glaskeramisk komfur, bryggers, kælder eller lignende"

                                className="flex-1 min-w-0 border border-gray-300 px-4 py-3" />

                            <button className="bg-[#162A41] text-white px-8 py-3 shrink-0">Søg</button>
                        </div>
                    </div>
                </form>
            </div>

        </div>
    )
}