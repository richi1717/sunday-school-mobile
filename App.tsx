import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { StatusBar } from 'expo-status-bar'
import { useColorScheme } from 'react-native'
import BooksScreen from './screens/BooksScreen'
import ChaptersScreen from './screens/ChaptersScreen'
import LessonScreen from './screens/LessonScreen'
import type { RootStackParamList } from './types/navigation'

const Stack = createNativeStackNavigator<RootStackParamList>()

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 5 * 60 * 1000 } },
})

export default function App() {
  const scheme = useColorScheme()
  const isDark = scheme === 'dark'

  const navTheme = isDark
    ? { ...DarkTheme, colors: { ...DarkTheme.colors, primary: '#a78bfa' } }
    : { ...DefaultTheme, colors: { ...DefaultTheme.colors, primary: '#7c3aed' } }

  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <NavigationContainer theme={navTheme}>
        <Stack.Navigator
          screenOptions={{
            headerTintColor: isDark ? '#a78bfa' : '#7c3aed',
            headerBackButtonDisplayMode: 'minimal',
          }}
        >
          <Stack.Screen
            name="Books"
            component={BooksScreen}
            options={{ title: 'Sunday School Notes' }}
          />
          <Stack.Screen name="Chapters" component={ChaptersScreen} />
          <Stack.Screen
            name="Lesson"
            component={LessonScreen}
            options={{ headerBackTitle: 'Chapters' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </QueryClientProvider>
  )
}
