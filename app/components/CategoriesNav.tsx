
import { getAllCategories } from "@/app/lib/books";
import CategoriesNavClient from "./CategoriesNavClient";

export default async function CategoriesNav() {
    const uniqueCategories = await getAllCategories();

    return <CategoriesNavClient categories={uniqueCategories} />;
}