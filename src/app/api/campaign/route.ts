import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {

    const formData = await req.formData();

    const name = formData.get("name") as string;

    const model = formData.get("model") as File | null;

    const video = formData.get("video") as File | null;


    const id = name
        .toLowerCase()
        .replace(/\s+/g, "-");


    let modelUrl = null;
    let videoUrl = null;


    if (model) {

        const bytes = await model.arrayBuffer();

        const buffer = Buffer.from(bytes);

        const fileName = `${id}-${model.name}`;

        const filePath = path.join(
            process.cwd(),
            "public/uploads",
            fileName
        );

        fs.writeFileSync(filePath, buffer);

        modelUrl = `/uploads/${fileName}`;

    }


    if (video) {

        const bytes = await video.arrayBuffer();

        const buffer = Buffer.from(bytes);

        const fileName = `${id}-${video.name}`;

        const filePath = path.join(
            process.cwd(),
            "public/uploads",
            fileName
        );

        fs.writeFileSync(filePath, buffer);

        videoUrl = `/uploads/${fileName}`;

    }


    // TEMP: Save JSON file as database

    const campaignData = {

        id,
        modelUrl,
        videoUrl,

    };


    fs.writeFileSync(

        path.join(
            process.cwd(),
            "public/uploads",
            `${id}.json`
        ),

        JSON.stringify(campaignData)

    );


    return NextResponse.json({

        success: true,
        campaign: campaignData,

        arUrl: `/ar/${id}`

    });

}
