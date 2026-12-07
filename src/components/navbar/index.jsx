import Link from "next/link";

export default function NavBar() {

    return (
        <nav className="h-22.5 flex justify-between items-center mx-auto w-300">
            <img className="w-75" src="/logo.png" alt="" />

            <ul className="flex gap-2">

                <Link href="/boliger">Boliger til salg</Link>
                <Link href="/medarbejdere">Mæglere</Link>
                <Link href="/favoritter">Mine favoritter</Link>
                <Link href="/kontakt">Kontakt os</Link>

            </ul>
        </nav>
    )

}