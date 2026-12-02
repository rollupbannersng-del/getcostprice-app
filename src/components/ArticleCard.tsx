import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { PostSummary } from '../lib/api';
import { formatDate } from '../lib/html';
import { usePalette } from '../lib/theme';

export function ArticleCard({ post, compact = false }: { post: PostSummary; compact?: boolean }) {
  const c = usePalette();
  const open = () => router.push({ pathname: '/article/[id]', params: { id: String(post.id) } });
  return (
    <Pressable
      onPress={open}
      accessibilityRole="link"
      accessibilityLabel={post.title}
      style={({ pressed }) => [styles.card, { backgroundColor: c.card, borderColor: c.border, opacity: pressed ? 0.85 : 1 }]}
    >
      {post.image ? (
        <Image
          source={post.image}
          style={compact ? styles.thumb : styles.hero}
          contentFit="cover"
          transition={150}
          accessibilityIgnoresInvertColors
        />
      ) : null}
      <View style={compact ? styles.bodyCompact : styles.body}>
        <Text style={[styles.title, { color: c.text }]} numberOfLines={compact ? 3 : 2}>
          {post.title}
        </Text>
        {!compact && post.excerpt ? (
          <Text style={[styles.excerpt, { color: c.muted }]} numberOfLines={2}>
            {post.excerpt}
          </Text>
        ) : null}
        <Text style={[styles.meta, { color: c.muted }]}>{formatDate(post.date)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 14, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden', marginBottom: 12 },
  hero: { width: '100%', aspectRatio: 16 / 9 },
  thumb: { width: '100%', aspectRatio: 16 / 10 },
  body: { padding: 14, gap: 6 },
  bodyCompact: { padding: 10, gap: 4 },
  title: { fontSize: 17, fontWeight: '700', lineHeight: 22 },
  excerpt: { fontSize: 14, lineHeight: 20 },
  meta: { fontSize: 12 },
});
