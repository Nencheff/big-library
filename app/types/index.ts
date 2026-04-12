import type { ReactNode } from "react"

// Data Types
export type Book = {
  id: number
  name: string
  author: string
  likes: number
  image: string
  category: string
  dateAdded: string
}

// Page Types
export type RootLayoutProps = Readonly<{
  children: React.ReactNode
}>

export type BookDetailPageProps = {
  params: Promise<{
    id: string
  }>
}

// Component Types
export type BookCardProps = {
  book: Book
}

export type PillProps = {
  children: ReactNode
  className?: string
  role?: string
}

export type BookCategorySlug = "fiction" | "non-fiction" | "romance" | 'fantasy' | 'thriller' | 'horror' | 'historical' | 'biography' | 'self-help'

export type CategoryPageProps = {
  params: Promise<{
    categoryName: BookCategorySlug
  }>
}

export type BooksPageProps = {
    searchParams: Promise<{
        query?: string
    }>
}

export type BooksGridProps = {
    title: string
    books: Book[]
}