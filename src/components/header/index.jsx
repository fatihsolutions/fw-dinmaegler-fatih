import Link from "next/link";

export default function Header() {
    return (
        <header className="w-full bg-[#162A41] h-15.5">

            <div className="max-w-300 h-full mx-auto flex justify-between items-center text-white">
                <div className="text-white m-3 flex items-center gap-5">
                    <a href="mailto:info@dinmaegler.dk" className="flex items-center gap-2">
                        <img src="/mail.png" alt="" className="w-5 h-5 brightness-0 invert" />
                        info@dinmaegler.dk
                    </a>
                    <a href="tel:+4512345678" className="flex items-center gap-2">
                        <img src="/calling.png" alt="" className="w-5 h-5 brightness-0 invert" />
                        +45 1234 5678

                    </a>
                </div>

                <Link href="/login">
                    <button className="flex items-center gap-2"><img src="/user.png" alt="" className="w-5 h-5 brightness-0 invert" />
                        Login</button>
                </Link>
            </div>
        </header>

    )
}