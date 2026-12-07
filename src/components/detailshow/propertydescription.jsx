export default function PropertyDescription({ home }) {
    return (
        <article className="py-6 mt-4 grid gap-x-16 w-277 mx-auto grid-cols-3 items-center">
            <div className="flex flex-col col-span-2"><p className="text-2xl">Beskrivelse</p>
                <p className="whitespace-pre-line leading-8">{home.description}</p></div>

        </article>
    )
}