export default function PropertyHero({ home }) {
    console.log(home)
    return (

        <img
            src={`https://dinmaegler.up.railway.app/file-bucket${home.images[0].path}`} alt=""
            className="w-full h-125 object-cover" />


    )
}