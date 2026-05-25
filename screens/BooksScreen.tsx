import type { NativeStackScreenProps } from '@react-navigation/native-stack'
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { useLessonsQuery } from '../api/lessons'
import { useColors } from '../hooks/useColors'
import { getOrderedListOfBooksFromLessons } from '../utils/helpers'
import type { RootStackParamList } from '../types/navigation'

type Props = NativeStackScreenProps<RootStackParamList, 'Books'>

export default function BooksScreen({ navigation }: Props) {
  const { data, isLoading, isError } = useLessonsQuery()
  const books = getOrderedListOfBooksFromLessons(data)
  const c = useColors()

  if (isLoading) {
    return (
      <View style={[styles.center, { backgroundColor: c.background }]}>
        <ActivityIndicator size="large" color={c.purple} />
      </View>
    )
  }

  if (isError) {
    return (
      <View style={[styles.center, { backgroundColor: c.background }]}>
        <Text style={[styles.error, { color: c.textSecondary }]}>
          Unable to load lessons.{'\n'}Check your connection.
        </Text>
      </View>
    )
  }

  return (
    <FlatList
      data={books}
      keyExtractor={(book) => book}
      style={{ backgroundColor: c.background }}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={[styles.headerText, { color: c.textSecondary }]}>
            Family Life Church of Dora{'\n'}Sunday School Bible Study Notes
          </Text>
        </View>
      }
      renderItem={({ item: book }) => (
        <TouchableOpacity
          style={styles.row}
          onPress={() => navigation.navigate('Chapters', { book })}
        >
          <Text style={[styles.bookName, { color: c.text }]}>{book}</Text>
          <Text style={[styles.chevron, { color: c.textSecondary }]}>›</Text>
        </TouchableOpacity>
      )}
      ItemSeparatorComponent={() => (
        <View style={[styles.separator, { backgroundColor: c.separator }]} />
      )}
    />
  )
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  list: { paddingVertical: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  bookName: { fontSize: 17 },
  chevron: { fontSize: 22 },
  separator: { height: StyleSheet.hairlineWidth, marginLeft: 20 },
  error: { fontSize: 16, textAlign: 'center', lineHeight: 24 },
  header: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
  headerText: { fontSize: 14, lineHeight: 20 },
})
