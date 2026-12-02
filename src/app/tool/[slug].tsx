import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import type { ShouldStartLoadRequest } from 'react-native-webview/lib/WebViewTypes';
import { TOOL_PAGE_CLEANUP } from '../../components/articleHtml';
import { SITE_URL, TOOLS } from '../../lib/config';
import { openLink } from '../../lib/links';
import { usePalette } from '../../lib/theme';

export default function ToolScreen() {
  const c = usePalette();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const tool = TOOLS.find((t) => t.slug === slug);
  const url = `${SITE_URL}/tools/${slug}/`;
  const [failed, setFailed] = useState(false);
  const ref = useRef<React.ComponentRef<typeof WebView>>(null);

  // The calculator runs on its own page; anything that leaves that page is
  // routed through the app (articles in-app, other sites in the browser).
  const onShouldStart = (req: ShouldStartLoadRequest) => {
    const target = req.url.split('#')[0].replace(/\/?$/, '/');
    if (target === url || req.url.startsWith('about:')) return true;
    if (!req.url.startsWith('http')) return false;
    if (req.isTopFrame === false) return true;
    openLink(req.url);
    return false;
  };

  return (
    <View style={[styles.flex, { backgroundColor: c.card }]}>
      <Stack.Screen options={{ title: tool ? `${tool.title} calculator` : 'Calculator' }} />
      {failed ? (
        <View style={styles.center}>
          <Ionicons name="cloud-offline-outline" size={40} color={c.muted} />
          <Text style={[styles.msg, { color: c.text }]}>Calculators need an internet connection.</Text>
          <Pressable
            onPress={() => {
              setFailed(false);
              ref.current?.reload();
            }}
            style={[styles.retry, { borderColor: c.accent }]}
          >
            <Text style={{ color: c.accent, fontWeight: '600' }}>Try again</Text>
          </Pressable>
        </View>
      ) : (
        <WebView
          ref={ref}
          source={{ uri: url }}
          injectedJavaScriptBeforeContentLoaded={TOOL_PAGE_CLEANUP}
          injectedJavaScript={TOOL_PAGE_CLEANUP}
          onShouldStartLoadWithRequest={onShouldStart}
          setSupportMultipleWindows={false}
          onError={() => setFailed(true)}
          startInLoadingState
          renderLoading={() => <ActivityIndicator style={StyleSheet.absoluteFill} color={c.accent} />}
          style={styles.flex}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  msg: { fontSize: 16, fontWeight: '600', textAlign: 'center' },
  retry: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 18, paddingVertical: 8 },
});
