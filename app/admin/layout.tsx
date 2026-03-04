import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: {
        default: "Admin – Falcon Holidays",
        template: "%s | Admin – Falcon Holidays",
    },
};

// Keep admin routes dynamic because they read live database-backed data.
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-gray-50 min-h-screen">{children}</div>
    );
}
