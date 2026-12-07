import Login from "../../components/login";
import GridLayout from "@/components/gridlayout"

export default function LoginPage() {
    return (
        <GridLayout >
            <main className="col-span-2">
                <h1 className="text-center font-bold">Log ind</h1>
                <Login />
            </main></GridLayout>
    )
}