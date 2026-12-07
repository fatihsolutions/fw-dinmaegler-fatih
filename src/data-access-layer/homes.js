import serverFetch from "@/lib/serverFetch";

export default async function getHomes() {
    "use cache";

    return await serverFetch({
        endpoint: "/homes",
        method: "GET"
    });
}

export async function getSingleHome(slug) {
    "use cache";
    return await serverFetch({
        endpoint: `/homes/${slug}`,
        method: "GET"
    });
} 