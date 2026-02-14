"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { getCampaign } from "@/features/campaign/campaignService";

const ARCanvas = dynamic(() => import("@/features/ar/ARCanvas"), {
    ssr: false,
});

export default function Page({
    params,
}: {
    params: { campaignId: string };
}) {
    const [campaign, setCampaign] = useState<any>(null);

    useEffect(() => {
        async function load() {
            const data = await getCampaign(params.campaignId);
            setCampaign(data);
        }

        load();
    }, [params.campaignId]);

    if (!campaign) return <div>Loading...</div>;

    return (
        <ARCanvas
            modelUrl={campaign.modelUrl}
            videoUrl={campaign.videoUrl}
        />
    );
}
