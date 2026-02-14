"use client";

import Link from "next/link";

export default function AdminPage() {

    return (

        <div className="p-10">

            <h1 className="text-3xl font-bold mb-5">
                AR Campaign Admin
            </h1>


            <Link href="/admin/create">

                <button className="bg-blue-500 text-white px-5 py-3 rounded">

                    Create Campaign

                </button>

            </Link>

        </div>

    );

}
