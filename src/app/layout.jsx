import "./globals.css";

export const metadata = {
    title: "Maadhav Agarwal | Full Stack & ML Engineer",
    description:
        "Portfolio of Maadhav Manish Agarwal – Full Stack Developer (MERN), ML Engineer, and Computer Engineering student at NMIMS. Explore projects, skills, and experience.",
    keywords: [
        "Maadhav Agarwal",
        "Full Stack Developer",
        "MERN Stack",
        "Machine Learning",
        "NMIMS",
        "Portfolio",
    ],
    authors: [{ name: "Maadhav Agarwal" }],
    openGraph: {
        title: "Maadhav Agarwal | Full Stack & ML Engineer",
        description: "Building dynamic web applications and intelligent systems",
        type: "website",
    },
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
