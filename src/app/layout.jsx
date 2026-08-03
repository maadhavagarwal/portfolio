import "./globals.css";

export const metadata = {
    title: "Maadhav Agarwal — Full Stack & ML Engineer",
    description:
        "Portfolio of Maadhav Manish Agarwal — Full Stack Developer (MERN) and ML Engineer, Computer Engineering student at NMIMS, Mumbai.",
    keywords: ["Maadhav Agarwal", "Full Stack Developer", "MERN Stack", "Machine Learning", "NMIMS", "Portfolio"],
    authors: [{ name: "Maadhav Agarwal" }],
    openGraph: {
        title: "Maadhav Agarwal — Full Stack & ML Engineer",
        description: "Building reliable software and intelligent systems.",
        type: "website",
    },
};

export const viewport = {
    themeColor: "#0a0b0d",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
            </head>
            <body>{children}</body>
        </html>
    );
}
