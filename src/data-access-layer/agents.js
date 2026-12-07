import serverFetch from "@/lib/serverFetch";

export default async function getAgents() {
    "use cache";
    return await serverFetch({
        endpoint: "/agents",
        method: "GET"
    });
}

export async function getSingleAgent(slug) {
    "use cache";
    return await serverFetch({
        endpoint: `/agents/${slug}`,
        method: "GET"
    });
} 