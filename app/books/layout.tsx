import type { ReactNode } from "react"
import type { Metadata } from "next";
import CategoriesNav from "@/app/components/CategoriesNav";

export const metadata: Metadata = {
  title: "Big Library",
  description: "Big Library by Scrimba.com",
};

export default function BooksLayout({ children }: { children: ReactNode }) {
    return (
        <div className="relative flex flex-col md:justify-between min-h-screen md:flex-row md:ml-4 md:mr-4 overflow-auto">
            <CategoriesNav />
            <main className="flex-1 md:ml-34">{children}</main>
        </div>
    );
}
