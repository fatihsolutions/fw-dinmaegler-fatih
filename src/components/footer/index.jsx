import GridLayout from "../gridlayout"

export default function Footer() {
    return (
        <footer className="bg-[linear-gradient(to_bottom,#f8f8fb_70%,white_70%)]">
            <GridLayout columns={2} className={"gap-10 py-15 grid-rows-2"}>
                <header className="col-span-3 leading-10 py-10">
                    <img src="/logo.png" alt="Din Mægler" />
                    <p>There are many variations of passages of Lorem Ipsum available, <br /> but the majority have suffered alteration in some form, by injected humour, or randomised words.</p>
                </header>


                <address className="row-span-2 bg-white shadow-md p-5">
                    <ul className="">
                        <li className="pb-2 grid grid-cols-[auto_1fr] grid-rows-2 items-center">

                            <img className="row-span-2 w-15 h-15" src="/phone-blue.png" alt="" />

                            <p className="text-xs leading-5 text-[#7B7B7B] font-normal not-italic">Ring til os</p>
                            <a href="tel:+4570704000">+45 7070 4000</a>

                        </li>
                        <li className="pb-4 grid grid-cols-[auto_1fr]  grid-rows-2 items-center">
                            <img className="w-15 h-15 row-span-2" src="/mail-blue.png" alt="" />
                            <span className="text-xs leading-5 text-[#7B7B7B] font-normal not-italic">Send en Email</span>
                            <a href="mailto:4000@dinmaegler.com">4000@dinmaegler.com</a>
                        </li>
                        <li className="grid grid-cols-[auto_1fr]  grid-rows-2">
                            <img className="row-span-2 w-15 h-15s" src="/location-blue.png" alt="" />
                            <span className="text-xs leading-5 text-[#7B7B7B] font-normal not-italic">butik</span>
                            <span>Stændertorvet 78,4000 Roskilde</span>

                        </li>
                    </ul>

                    <p className="mt-10 grid-rows-2">Din Mægler Roskilde, er din <br />
                        boligbutik i lokalområdet.</p>
                </address>

                <div className="">
                    <nav className="col-span-2">
                        <h3 className="text-xl">Quick Links</h3>

                        <ul className="font-roboto font-bold text-lg leading-10">
                            <li>Boliger til salg</li>
                            <li>Mæglere</li>
                            <li>Kontakt os</li>
                            <li>Log ind / bliv bruger</li>
                        </ul>
                    </nav>

                </div>


                <div className="col-span-2">
                    <p>Medlem af</p>
                    <h3 className="text-2xl">DMS</h3>
                    <p>Dansk Mægler Sammenslutning</p>
                </div>
            </GridLayout >

            <div className="bg-[#162A41] w-full text-center p-4 mt-2">
                <p className="text-white">Layout By Jit Banik 2020</p>
            </div>
        </footer >
    )
}