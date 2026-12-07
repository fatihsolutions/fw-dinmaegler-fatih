"use client";

import { useActionState } from "react";
import registerAction from "../../../data-access-layer/register-action";



const initialState = {
    name: "",
    email: "",
    password: "",
    error: undefined

};

export default function RegisterForm() {
    const [formState, formAction, pending] = useActionState(registerAction, initialState);

    return (

        <form action={formAction} className="flex justify-center flex-col w-300 mx-auto">
            <div>
                <label className="flex flex-col">
                    <span>Navn</span>
                    <input
                        type="text"
                        name="name"
                        placeholder="Dit Navn"
                        className="border rounded-md"
                        defaultValue={formState.name} />
                    {formState.error?.name && <span>{formState.error.name}</span>}
                </label>
            </div>
            <div>
                <label className="flex flex-col">
                    <span>email</span>
                    <input
                        type="text"
                        name="email"
                        placeholder="Din Mail"
                        className="border rounded-md"
                        defaultValue={formState.email} />
                    {formState.error?.email && <span>{formState.error.email}</span>}
                </label>
            </div>
            <div>
                <label className="flex flex-col">
                    <span>Adgangskode</span>
                    <input
                        type="password"
                        name="password"
                        placeholder="Angangskode"
                        className="border rounded-md"
                        defaultValue={formState.password} />
                    {formState.error?.password && <span>{formState.error.password}</span>}
                </label>
            </div>


            <button
                type="submit"
                className="bg-blue-500  text-white px-4 py-2 rounded-md"
                disabled={pending}>
                Registrer Bruger
            </button>

            <p>{formState?.message}</p>

        </form>

    );
}



