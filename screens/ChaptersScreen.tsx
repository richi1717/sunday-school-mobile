import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useEffect } from 'react'
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native'
import { useLessonsQuery } from '../api/lessons'
import { useColors } from '../hooks/useColors'
import { getChaptersList } from '../utils/helpers'
import type { RootStackParamList } from '../types/navigation'

type Props = NativeStackScreenProps<RootStackParamList, 'Chapters'>

export default function ChaptersScreen({ navigation, route }: Props) {
  const { book } = route.params
  const { data } = useLessonsQuery()
  const chapters = getChaptersList(data, book)
  const c = useColors()
  const { width } = useWindowDimensions()

  // 5 buttons per row, 12px container padding each side, 10px total margin per button
  const btnSize = Math.floor((width - 24) / 5) - 10

  useEffect(() => {
    navigation.setOptions({ title: book })
  }, [book, navigation])

  if (chapters.length === 0) {
    return (
      <View style={[styles.empty, { backgroundColor: c.background }]}>
        <Text style={{ color: c.textSecondary }}>No chapters yet</Text>
      </View>
    )
  }

  return (
    <ScrollView
      style={{ backgroundColor: c.background }}
      contentContainerStyle={styles.grid}
    >
      {chapters.map((chapter) => (
        <TouchableOpacity
          key={chapter}
          style={[
            styles.chapterBtn,
            { backgroundColor: c.chapterBtn, width: btnSize, height: btnSize },
          ]}
          onPress={() =>
            navigation.navigate('Lesson', { book, chapter: String(chapter) })
          }
        >
          <Text style={[styles.chapterNum, { color: c.chapterNum }]}>
            {chapter}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
  },
  chapterBtn: {
    margin: 5,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  chapterNum: { fontSize: 16, fontWeight: '500' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
})
