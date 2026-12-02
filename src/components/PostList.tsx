import { useCallback, useEffect, useRef, useState, type ReactElement } from 'react';
import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { getPosts, type PostSummary } from '../lib/api';
import { usePalette } from '../lib/theme';
import { ArticleCard } from './ArticleCard';

type Props = {
  category?: number;
  search?: string;
  header?: ReactElement;
  emptyText?: string;
};

/** Infinite, pull-to-refresh list of articles from the site. */
export function PostList({ category, search, header, emptyText = 'No articles found.' }: Props) {
  const c = usePalette();
  const [items, setItems] = useState<PostSummary[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const requestId = useRef(0);

  const load = useCallback(
    async (nextPage: number, replace: boolean) => {
      const id = ++requestId.current;
      setLoading(true);
      setError(null);
      try {
        const res = await getPosts({ page: nextPage, category, search });
        if (id !== requestId.current) return;
        setItems((prev) => {
          const merged = replace ? res.items : [...prev, ...res.items];
          const seen = new Set<number>();
          return merged.filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)));
        });
        setPage(nextPage);
        setTotalPages(res.totalPages);
      } catch {
        if (id === requestId.current) setError("Couldn't load articles. Check your connection and try again.");
      } finally {
        if (id === requestId.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [category, search],
  );

  useEffect(() => {
    setItems([]);
    load(1, true);
  }, [load]);

  const onRefresh = () => {
    setRefreshing(true);
    load(1, true);
  };

  const onEndReached = () => {
    if (!loading && !error && page < totalPages) load(page + 1, false);
  };

  return (
    <FlatList
      data={items}
      keyExtractor={(p) => String(p.id)}
      renderItem={({ item }) => <ArticleCard post={item} />}
      ListHeaderComponent={header}
      contentContainerStyle={styles.content}
      style={{ backgroundColor: c.bg }}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.6}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={c.accent} colors={[c.accent]} />}
      ListFooterComponent={
        loading && !refreshing ? (
          <ActivityIndicator style={styles.footer} color={c.accent} />
        ) : error ? (
          <View style={styles.footer}>
            <Text style={[styles.msg, { color: c.muted }]}>{error}</Text>
            <Pressable onPress={() => load(items.length ? page + 1 : 1, items.length === 0)} style={[styles.retry, { borderColor: c.accent }]}>
              <Text style={{ color: c.accent, fontWeight: '600' }}>Try again</Text>
            </Pressable>
          </View>
        ) : undefined
      }
      ListEmptyComponent={!loading && !error ? <Text style={[styles.msg, { color: c.muted }]}>{emptyText}</Text> : undefined}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32 },
  footer: { paddingVertical: 24, alignItems: 'center', gap: 12 },
  msg: { textAlign: 'center', fontSize: 15, paddingVertical: 24 },
  retry: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 18, paddingVertical: 8 },
});
