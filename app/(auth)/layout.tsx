export default function RootLayout({children} : {children: React.ReactNode}) {
    return (
        <div className="min-w-lg mx-auto p-5">
            {children}
        </div>
    )
}