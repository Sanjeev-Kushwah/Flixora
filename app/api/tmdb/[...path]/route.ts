import { NextRequest, NextResponse } from "next/server";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_API_KEY = process.env.TMDB_API_KEY || "";

export async function GET(request: NextRequest, { params }: { params: Promise<{ path: string[] }> }) {
    const { path } = await params;
    const requestUrl = new URL(request.url);
    const pathname = path.join("/");

    if (!TMDB_API_KEY) {
        return NextResponse.json(
            { error: "TMDB API key is not configured." },
            { status: 500 }
        );
    }

    const targetUrl = new URL(`${TMDB_BASE_URL}/${pathname}`);

    requestUrl.searchParams.forEach((value, key) => {
        if (key === "path") return;
        targetUrl.searchParams.set(key, value);
    });

    targetUrl.searchParams.set("api_key", TMDB_API_KEY);

    try {
        const response = await fetch(targetUrl.toString(), {
            headers: {
                Accept: "application/json",
            },
            cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
            return NextResponse.json(data, { status: response.status });
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to query TMDB" },
            { status: 500 }
        );
    }
}
