"use client";

import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Html } from "@react-three/drei";
import * as THREE from "three";
useGLTF.preload(
    "https://modelviewer.dev/shared-assets/models/Astronaut.glb"
);
export default function ARScene({
    modelUrl,
    videoUrl,
}: {
    modelUrl?: string;
    videoUrl?: string;
}) {

    const ref = useRef<THREE.Group>(null);


    // FIX: load only when modelUrl exists
    const gltf = useGLTF(
        modelUrl ? modelUrl : "/dummy.glb"
    ) as any;



    useEffect(() => {

        if (!modelUrl || !gltf?.scene) return;

        const box = new THREE.Box3().setFromObject(gltf.scene);

        const center = box.getCenter(new THREE.Vector3());

        const size = box.getSize(new THREE.Vector3());

        gltf.scene.position.sub(center);

        const maxDim = Math.max(size.x, size.y, size.z);

        const scale = 2 / maxDim;

        gltf.scene.scale.setScalar(scale);

    }, [gltf, modelUrl]);



    useFrame(() => {

        if (ref.current) {

            ref.current.rotation.y += 0.01;

        }

    });



    return (

        <>

            <ambientLight intensity={2} />



            {modelUrl && gltf?.scene && (

                <primitive
                    ref={ref}
                    object={gltf.scene}
                />

            )}



            {videoUrl && (

                <Html center>

                    <video
                        src={videoUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-64 rounded-lg shadow-lg"
                    />

                </Html>

            )}

        </>

    );

}
