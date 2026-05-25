export type RootStackParamList = {
  Books: undefined
  Chapters: { book: string }
  Lesson: { book: string; chapter: string }
}
