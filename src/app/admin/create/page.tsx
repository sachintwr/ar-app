"use client";

import { useState } from "react";
import axios from "axios";

export default function CreateCampaign() {

    const [name, setName] = useState("");

    const [model, setModel] = useState<File | null>(null);

    const [video, setVideo] = useState<File | null>(null);



    async function handleSubmit() {

        const formData = new FormData();

        formData.append("name", name);

        if (model) formData.append("model", model);

        if (video) formData.append("video", video);



        const res = await axios.post(
            "/api/campaign",
            formData
        );

        alert("Campaign Created");

        console.log(res.data);

    }



    return (

        <div className="p-10">

            <h2 className="text-2xl mb-5">
                Create Campaign
            </h2>


            <input
                placeholder="Campaign Name"
                className="border p-2 block mb-3"
                onChange={(e) =>
                    setName(e.target.value)
                }
            />


            <input
                type="file"
                accept=".glb"
                onChange={(e) =>
                    setModel(e.target.files?.[0] || null)
                }
            />


            <input
                type="file"
                accept="video/*"
                onChange={(e) =>
                    setVideo(e.target.files?.[0] || null)
                }
            />


            <button
                onClick={handleSubmit}
                className="bg-green-500 text-white px-5 py-3 mt-5"
            >
                Save
            </button>

        </div>

    );

}
