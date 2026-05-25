import booksOfTheBible from '../constants/booksOfTheBible'
import type { ChapterMap, LessonsData } from '../api/lessons'

export const filterByBook = (
  currentLessons: LessonsData | undefined,
  bookName: string,
): ChapterMap => currentLessons?.[bookName] ?? {}

export const getChaptersList = (
  currentLessons: LessonsData | undefined,
  book: string,
): number[] =>
  Object.keys(filterByBook(currentLessons, book))
    .map(Number)
    .sort((a, b) => a - b)

export const getNextAndPreviousChapter = (
  chapters: ChapterMap,
  chapter: string,
) => {
  const sorted = Object.keys(chapters)
    .map(Number)
    .sort((a, b) => a - b)
  const found = sorted.indexOf(Number(chapter))
  return {
    previous: sorted[found - 1],
    next: sorted[found + 1],
  }
}

export const getOrderedListOfBooksFromLessons = (
  currentLessons: LessonsData | undefined,
): (typeof booksOfTheBible)[number][] => {
  if (!currentLessons) return []
  return booksOfTheBible.filter((book) => currentLessons[book])
}

export const stripHtml = (html: string): string =>
  html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
