export default function Header({children}: {children: React.ReactNode}) {
    return (
        <header className="row-start-1 pr-4">
            {children}
        </header>
    )
}