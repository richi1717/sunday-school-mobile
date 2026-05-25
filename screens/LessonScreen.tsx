import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import { useEffect } from 'react'
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'
import { useLessonsQuery } from '../api/lessons'
import { LessonContent } from '../components/LessonContent'
import type { RootStackParamList } from '../types/navigation'

type Props = NativeStackScreenProps<RootStackParamList, 'Lesson'>

export default function LessonScreen({ navigation, route }: Props) {
  const { book, chapter } = route.params
  const { data, isLoading } = useLessonsQuery()
  const html = data?.[book]?.[chapter]

  useEffect(() => {
    navigation.setOptions({ title: `${book} ${chapter}` })
  }, [book, chapter, navigation])

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#7c3aed" />
      </View>
    )
  }

  if (!html) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>Coming soon</Text>
      </View>
    )
  }

  return <LessonContent html={html} />
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  empty: { fontSize: 18, color: '#999' },
})
