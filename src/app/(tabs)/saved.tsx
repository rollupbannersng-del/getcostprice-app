import Ionicons from '@expo/vector-icons/Ionicons';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ArticleCard } from '../../components/ArticleCard';
import { useSaved } from '../../lib/saved';
import { usePalette } from '../../lib/theme';

export default function SavedScreen() {
  const c = usePalette();
  const items = useSaved();
  return (
    <FlatList
      style={{ backgroundColor: c.bg }}
      contentContainerStyle={styles.content}
      data={items}
      keyExtractor={(p) => String(p.id)}
      renderItem={({ item }) => <ArticleCard post={item} />}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Ionicons name="bookmark-outline" size={40} color={c.muted} />
          <Text style={[styles.title, { color: c.text }]}>No saved guides yet</Text>
          <Text style={[styles.text, { color: c.muted }]}>
            Tap the bookmark on any article to keep it here. Saved guides open even without an internet connection.
          </Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, flexGrow: 1 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, paddingHorizontal: 24, paddingTop: 80 },
  title: { fontSize: 18, fontWeight: '700' },
  text: { fontSize: 14, textAlign: 'center', lineHeight: 20 },
});
