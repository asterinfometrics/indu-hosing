import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Indu Housing Development – Trusted Homes in Chennai Since 2000",
    description:
        "Independent villas, individual houses & apartments across Chennai. 38 projects delivered with honest guidance at every step.",
    icons: {
        icon: [
            { url: "/indu-housing-icon-favicon.png?v=2", type: "image/png" },
            { url: "/favicon.ico?v=2", sizes: "any" },
            { url: "/favicon.png?v=2", type: "image/png" },
            { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
            { url: "/favicon-16x16.png?v=2", sizes: "16x16", type: "image/png" },
        ],
        apple: [
            { url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" },
        ],
        shortcut: "/indu-housing-icon-favicon.png?v=2",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/indu-housing-icon-favicon.png?v=2" type="image/png" />
                <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
                <link rel="shortcut icon" href="/indu-housing-icon-favicon.png?v=2" type="image/png" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Onest:wght@300;400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body>
                <div style={{ width: "100%", minHeight: "100%", display: "flex", flexDirection: "column", alignItems: "center", overflowX: "hidden" }}>
                    {children}
                </div>
            </body>
        </html>
    );
}
