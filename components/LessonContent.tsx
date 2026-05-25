import { useCallback, useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { WebView } from 'react-native-webview'
import * as Speech from 'expo-speech'
import { useColors } from '../hooks/useColors'
import { stripHtml } from '../utils/helpers'

interface LessonContentProps {
  html: string
}

function htmlTemplate(body: string, bg: string, text: string, purple: string) {
  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: -apple-system, sans-serif; font-size: 16px; line-height: 1.65;
         padding: 16px; margin: 0; background: ${bg}; color: ${text}; }
  h3, h4, h5 { border-left: 3px solid ${purple}; padding-left: 12px;
                margin-top: 24px; margin-bottom: 4px; color: ${text}; }
  p { margin-top: 0; margin-bottom: 8px; }
  img { max-width: 100%; height: auto; }
  a { color: ${purple}; }
</style>
</head>
<body>${body}</body>
</html>`
}

export function LessonContent({ html }: LessonContentProps) {
  const [speaking, setSpeaking] = useState(false)
  const c = useColors()

  const handleToggleSpeech = useCallback(async () => {
    const isSpeaking = await Speech.isSpeakingAsync()
    if (isSpeaking) {
      await Speech.stop()
      setSpeaking(false)
    } else {
      Speech.speak(stripHtml(html), {
        language: 'en-US',
        onDone: () => setSpeaking(false),
        onStopped: () => setSpeaking(false),
        onError: () => setSpeaking(false),
      })
      setSpeaking(true)
    }
  }, [html])

  return (
    <View style={[styles.container, { backgroundColor: c.background }]}>
      <Pressable
        style={[
          styles.ttsButton,
          { borderColor: c.purple },
          speaking && { backgroundColor: c.purple },
        ]}
        onPress={handleToggleSpeech}
      >
        <Text
          style={[
            styles.ttsLabel,
            { color: c.purple },
            speaking && styles.ttsLabelActive,
          ]}
        >
          {speaking ? '⏹  Stop reading' : '▶  Read aloud'}
        </Text>
      </Pressable>
      <WebView
        style={styles.webview}
        source={{ html: htmlTemplate(html, c.webBg, c.webText, c.purple) }}
        scrollEnabled
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  webview: { flex: 1 },
  ttsButton: {
    margin: 16,
    marginBottom: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    alignSelf: 'flex-start',
  },
  ttsLabel: { fontWeight: '600', fontSize: 15 },
  ttsLabelActive: { color: '#fff' },
})
