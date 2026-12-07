import Link from "next/link"
export default function HomeCard({ home }) {
    console.log(home)

    return (
        <Link href={`/propertypage/${home.slug}`} >
            <article className="bg-white">

                <div className="h-56">
                    <img
                        src={`https://dinmaegler.up.railway.app/file-bucket${home.thumbnail.path}`}
                        className="object-cover h-full w-full"
                        alt="" /></div>




                <div className=""><h2 className="font-bold text-2xl">{home.slug} • {home.address2} </h2>
                    <p>{home.postalcode} <span>{home.city}</span></p>
                    <p><strong className="font-bold">{home.type}</strong> <span>Ejerudgift:{home.cost}</span></p>
                    <div className="flex gap-4 justify-between">
                        <p>{home.rooms}værelser</p>    </div>
                    <p>{home.price}kr.</p></div>


            </article>
        </Link >
    )
}