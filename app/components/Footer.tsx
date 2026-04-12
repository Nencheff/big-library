export default function Footer() {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="w-full m-auto text-center text-sm text-gray-500 pl-4 pr-4">
           <p>&copy; {currentYear} Big Library by Scrimba. All rights reserved.</p>
        </footer>
    )
}