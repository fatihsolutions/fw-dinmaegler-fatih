'use client'
import GridLayout from "../gridlayout";
import { useActionState } from "react";
import newsletterAction from "@/data-access-layer/newsletter-action"

export default function NewsLetter() {
    const [state, formAction, isPending] = useActionState(newsletterAction, {})
    return (

        <div className="bg-blue-300 py-20 mt-4">
            <GridLayout columns={2} className="items-center">
                <h3 className="text-white">Tilmeld dig vores nyhedsbrev <br /> og
                    hold dig opdateret på boligmarkedet</h3>
                <form action={formAction} className="relative flex items-center">
                    <input
                        type="text"
                        name="email"
                        defaultValue={state.email ?? ""}
                        className="w-full p-4 pr-12 bg-white border-2"
                        placeholder="Indtast din Email adresse" />

                    <button
                        type="submit"
                        disabled={isPending}
                        className="absolute right-4 cursor-pointer"
                        aria-label="tilmeld nyhedsbrev"
                    >
                        <img className="w-5 h-5" src="/right-arrow.png" alt="" />
                    </button>
                </form>
                <p className="text-red-600">
                    {state.error?.email?.[0]}
                </p>
                <p className="text-white">
                    {state.message}
                </p>
            </GridLayout>
        </div>
    )
}