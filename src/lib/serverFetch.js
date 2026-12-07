const API_BASE_URL = "https://dinmaegler.up.railway.app";

export default async function serverFetch({
    endpoint,
    method = "GET",
    body = undefined,
    authorization = undefined
}) {



    const endpointToFetch = endpoint.startsWith("http") ? endpoint : API_BASE_URL + endpoint;
    console.log("API_BASE_URL:", endpointToFetch)
    const response = await fetch(endpointToFetch, {
        method,
        headers: {
            "content-type": "application/json",
            ...(authorization && { authorization })
        },
        ...(body !== undefined && {
            body: JSON.stringify(body)
        })
    });

    if (!response.ok) {

        const errorBody = await response.text();

        console.log("Status:", response.status);
        console.log("Backend error:", errorBody);

        throw new Error("API_RESPONSE_NOT_OK");
    }


    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json"))
        return await response.json();

    return true;

}

