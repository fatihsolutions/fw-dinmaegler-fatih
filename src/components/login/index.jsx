"use client";

import { useActionState } from "react";
import loginAction from "@/data-access-layer/login-action"
import Link from "next/link";

const initialState = {
    email: "",
    password: "",
    error: undefined

};

export default function Login() {
    const [formState, formAction, pending] = useActionState(loginAction, initialState);

    return (
        <form action={formAction} className="col-start-5 col-span-4">
            <div>
                <label className="flex flex-col">
                    <span>Email</span>
                    <input type="email"
                        name="email" placeholder="Din Email" className="border rounded-md" defaultValue={formState.email} />
                    {formState.error?.username && <span>{formState.error.username}</span>}
                </label>
            </div>
            <div>
                <label className="flex flex-col">
                    <span>Adgangskode</span>
                    <input type="password" name="password" placeholder="Angangskode" className="border rounded-md" defaultValue={formState.password} />
                    {formState.error?.password && <span>{formState.error.password}</span>}
                </label>
            </div>


            <button type="submit" className="bg-blue-500  text-white px-4 py-2 rounded-md" disabled={pending}>
                Log ind
            </button>

            <p>{formState?.message}</p>

        </form>
    );
}



