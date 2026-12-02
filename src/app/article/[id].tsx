import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import type { ShouldStartLoadRequest } from 'react-native-webview/lib/WebViewTypes';
import { buildArticleHtml } from '../../components/articleHtml';
import { getPost, getPostBySlug, type Post } from '../../lib/api';
import { openLink } from '../../lib/links';
import { getSavedPost, toggleSaved, useIsSaved } from '../../lib/saved';
import { usePalette } from '../../lib/theme';

export default function ArticleScreen() {
  const c = usePalette();
  const { id, slug } = useLocalSearchParams<{ id: string; slug?: string }>();
  const numericId = Number(id);
  const [post, setPost] = useState<Post | null>(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const saved = useIsSaved(post?.id);

  useEffect(() => {
    let alive = true;
    setError(false);
    (async () => {
      try {
        let result: Post | null = null;
        if (numericId > 0) {
          try {
            result = await getPost(numericId);
          } catch {
            // Offline: fall back to the copy saved on this phone, if any.
            result = await getSavedPost(numericId);
          }
        } else if (slug) {
          result = await getPostBySlug(slug);
        }
        if (!alive) return;
        if (result) setPost(result);
        else setError(true);
      } catch {
        if (alive) setError(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, [numericId, slug, attempt]);

  const html = useMemo(() => (post ? buildArticleHtml(post) : ''), [post]);

  const onShare = () => {
    if (post) Share.share({ message: `${post.title}\n${post.link}`, url: post.link, title: post.title }).catch(() => {});
  };

  // Keep the article inside the WebView; route every tapped link through openLink.
  const onShouldStart = (req: ShouldStartLoadRequest) => {
    const url = req.url;
    if (url.startsWith('about:') || url.startsWith('data:')) return true;
    if (url === 'https://getcostprice.com/') return true; // initial render with the base URL
    if (url.startsWith('https://getcostprice.com/#')) return false; // in-page anchors are handled by the page script
    if (req.navigationType === 'click' || url.startsWith('http') || url.startsWith('mailto:') || url.startsWith('tel:')) {
      openLink(url);
      return false;
    }
    return true;
  };

  return (
    <View style={[styles.flex, { backgroundColor: c.card }]}>
      <Stack.Screen
        options={{
          title: '',
          headerRight: () =>
            post ? (
              <View style={styles.actions}>
                <Pressable onPress={() => toggleSaved(post)} hitSlop={10} accessibilityLabel={saved ? 'Remove from saved' : 'Save article'}>
                  <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={22} color={c.accent} />
                </Pressable>
                <Pressable onPress={onShare} hitSlop={10} accessibilityLabel="Share article">
                  <Ionicons name="share-outline" size={22} color={c.accent} />
                </Pressable>
              </View>
            ) : null,
        }}
      />
      {post ? (
        <WebView
          originWhitelist={['*']}
          source={{ html, baseUrl: 'https://getcostprice.com/' }}
          onShouldStartLoadWithRequest={onShouldStart}
          setSupportMultipleWindows={false}
          allowsLinkPreview={false}
          style={[styles.flex, { backgroundColor: c.card }]}
          decelerationRate="normal"
          showsHorizontalScrollIndicator={false}
          startInLoadingState
          renderLoading={() => <ActivityIndicator style={StyleSheet.absoluteFill} color={c.accent} />}
        />
      ) : error ? (
        <View style={styles.center}>
          <Ionicons name="cloud-offline-outline" size={40} color={c.muted} />
          <Text style={[styles.msg, { color: c.text }]}>This guide couldn't be loaded.</Text>
          <Text style={[styles.sub, { color: c.muted }]}>Check your connection. Saved guides open offline from the Saved tab.</Text>
          <Pressable onPress={() => setAttempt((n) => n + 1)} style={[styles.retry, { borderColor: c.accent }]}>
            <Text style={{ color: c.accent, fontWeight: '600' }}>Try again</Text>
          </Pressable>
        </View>
      ) : (
        <ActivityIndicator style={styles.flex} color={c.accent} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  actions: { flexDirection: 'row', gap: 20, marginRight: 4 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, padding: 24 },
  msg: { fontSize: 17, fontWeight: '700' },
  sub: { fontSize: 14, textAlign: 'center' },
  retry: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 18, paddingVertical: 8, marginTop: 6 },
});
