export default function PropertyDetails({ home }) {
    return (
        <article className="py-6 mt-4 grid gap-x-16 w-277 mx-auto grid-cols-3 items-center">
            <div className="flex justify-between flex-col gap-4">
                <div><span>SagsNummer:</span>
                    <span className="whitespace-nowrap">{home.id}</span>
                </div>
                <div> <span>Boligareal:</span>
                    <span>{home.livingspace}</span></div>
                <div>
                    <span>Grundareal:</span>
                    <span>{home.lotsize}</span>
                </div>
                <div> <span>Rum/Værelser</span>
                    <span>{home.rooms}</span></div>
                <div> <span>Antal Plan</span></div>

            </div>



            <div className="flex flex-col gap-4 justify-between">
                <div><span>Kælder</span>
                    <span>{home.basementsize}</span></div>
                <div><span>Byggeår</span>
                    <span>{home.built}</span></div>

                <div><span>Ombygget </span>
                    <span>{home.remodel}</span></div>

                <div> <span>Energimærke </span>
                    <span>{home.energylabel}</span></div>

            </div>


            <div>
                <div>
                    <span>Udbetaling: Kr. </span>
                    <span>{home.payment.toLocaleString("da-DK")}</span>
                </div>
                <div>
                    <span>Brutto ex.ejerudgift </span>
                    <span>{home.gross}</span>
                </div>
                <div>
                    <span>Netto ex. ejerudgift: Kr. </span>
                    <span>{home.netto} </span>
                </div>
                <div>
                    <span>Ejerudgifter: kr.  </span>
                    <span>{home.cost} </span>
                </div>




            </div>




        </article>
    )
}