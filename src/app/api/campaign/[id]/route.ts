import { NextResponse } from "next/server";

export async function GET() {
    return NextResponse.json({
        modelUrl:
            "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
        videoUrl: null,
    });
}
