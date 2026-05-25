import AsyncStorage from '@react-native-async-storage/async-storage'
import axios from 'axios'
import { useQuery } from '@tanstack/react-query'

export type ChapterMap = { [chapter: string]: string }
export type LessonsData = { [book: string]: ChapterMap }

const CACHE_KEY = 'lessons_v1'

function normalizeStudies(raw: Record<string, unknown>): LessonsData {
  const result: LessonsData = {}
  for (const [book, chapters] of Object.entries(raw)) {
    const entries = Array.isArray(chapters)
      ? chapters.map((content, idx) => [String(idx), content] as const)
      : Object.entries(chapters as Record<string, unknown>)
    result[book] = Object.fromEntries(
      entries.filter(([, content]) => content != null),
    ) as ChapterMap
  }
  return result
}

export const useLessonsQuery = () =>
  useQuery({
    queryKey: ['lessons'],
    queryFn: async (): Promise<LessonsData> => {
      try {
        const { data } = await axios.get(
          `${process.env.EXPO_PUBLIC_FIREBASE_DB_URL}/studies.json`,
        )
        const lessons = normalizeStudies(data)
        await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(lessons))
        return lessons
      } catch {
        const cached = await AsyncStorage.getItem(CACHE_KEY)
        if (cached) return JSON.parse(cached) as LessonsData
        throw new Error('No connection and no cached data.')
      }
    },
    staleTime: 5 * 60 * 1000,
    networkMode: 'always',
  })
