import GridLayout from "../gridlayout";
export default function AppPromotion() {
    return (
        <section className=" bg-[#162A41]">
            <GridLayout className={"mt-4 h-128 pt-10 mx-auto my-auto"} columns={2}>
                <div className="mt-3 mx-auto pl-4">
                    <h2 className="text-white font-roboto font-bold text-4xl leading-13,5">Hold dig opdateret <br />
                        på salgsprocessen
                    </h2>
                    <p className="w-152 text-white">Når du sælger din bolig hos Din Mægler, kommunikerer du nemt med den <br />
                        ansvarlige mægler eller butik med vores app. Her kan du også se statistik på <br />
                        interessen for din bolig i alle vores salgskanaler.</p>

                    <div className="flex gap-3">
                        <button
                            className="gap-1 mt-6 bg-white flex justify-center px-8 py-3 shrink-0 whitespace-nowrap">
                            <img src="/play.png" alt="" /> Google Play
                        </button>

                        <button
                            className=" gap-1 mt-6 bg-[#162A41] border border-white flex justify-center text-white px-8 py-3 shrink-0">
                            <img src="/apple.png" alt="" />
                            Apple Store
                        </button>
                    </div>

                </div>
                <div className="flex">
                    <img className="w-67 h-106" src="/phone.png" alt="" />
                    <img className="w-67 h-106" src="/phone1.png" alt="" />
                </div>




            </GridLayout >

        </section>
    )
}