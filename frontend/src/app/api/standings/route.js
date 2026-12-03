export async function GET() {
    try {
        const backendURL = 
            process.env.BACKEND_URL || "http://localhost:5001";

        const response = await fetch(
            `${backendURL}/api/standings`,
            { cache: "no-store" }
        );

        if(!response.ok) {
            throw new Error(`Backend returned status ${response.status}`);
        }

        const data = await response.json();

        return Response.json(data);
    } catch (error) {
        console.error("Error contacting NHL backend:", error);

        return Response.json(
            { error: "Unable to retrieve standings data" },
            { status: 500 }
        );
    }
}