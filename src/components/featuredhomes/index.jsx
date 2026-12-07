import HomeCard from "../homecard";


export default function FeaturedHomes({ filteredHomes }) {


    return (
        <div className="grid grid-cols-2 gap-6 w-300 mx-auto">
            {filteredHomes.map(home => (
                <HomeCard key={home.id} home={home} />
            ))}
        </div>

    )
}