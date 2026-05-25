import { useColorScheme } from 'react-native'

const light = {
  background: '#ffffff',
  surface: '#f7f7f7',
  text: '#1a1a1a',
  textSecondary: '#666666',
  separator: '#e0e0e0',
  chapterBtn: '#f0eafa',
  chapterNum: '#7c3aed',
  purple: '#7c3aed',
  headerBg: '#ffffff',
  webBg: '#ffffff',
  webText: '#1a1a1a',
}

const dark = {
  background: '#121212',
  surface: '#1e1e1e',
  text: '#f0f0f0',
  textSecondary: '#aaaaaa',
  separator: '#333333',
  chapterBtn: '#2a1a4e',
  chapterNum: '#a78bfa',
  purple: '#a78bfa',
  headerBg: '#1a1a1a',
  webBg: '#121212',
  webText: '#e8e8e8',
}

export function useColors() {
  const scheme = useColorScheme()
  return scheme === 'dark' ? dark : light
}
