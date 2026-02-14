"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import ARScene from "./ARScene";

export default function ARCanvas({
    modelUrl,
    videoUrl,
}: {
    modelUrl?: string;
    videoUrl?: string;
}) {

    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [cameraReady, setCameraReady] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        let localStream: MediaStream | null = null;

        async function initCamera() {

            try {

                const stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        facingMode: "environment",
                        width: { ideal: 1920 },
                        height: { ideal: 1080 },
                    },
                    audio: false,
                });

                localStream = stream;

                if (videoRef.current) {

                    videoRef.current.srcObject = stream;

                    await videoRef.current.play().catch(() => { });

                    setCameraReady(true);

                }

            } catch (err) {

                console.error(err);

                setError("Camera permission denied");

            }

        }

        initCamera();

        return () => {

            localStream?.getTracks().forEach(track => track.stop());

        };

    }, []);


    if (error) {

        return (
            <div className="flex h-screen items-center justify-center text-red-500">
                {error}
            </div>
        );

    }


    return (

        <div className="relative h-screen w-screen overflow-hidden bg-black">

            {/* Camera Feed */}

            <video
                ref={videoRef}
                className="absolute top-0 left-0 w-full h-full object-cover z-0"
                playsInline
                muted
            />



            {/* AR Canvas */}

            <Canvas

                className="absolute top-0 left-0 z-10 w-full h-full"

                gl={{
                    alpha: true,
                    antialias: true,
                }}

                camera={{
                    position: [0, 0, 8],
                    fov: 75,
                    near: 0.1,
                    far: 1000,
                }}

            >

                {cameraReady && (

                    <ARScene
                        modelUrl={modelUrl}
                        videoUrl={videoUrl}
                    />

                )}

            </Canvas>

        </div>

    );

}
