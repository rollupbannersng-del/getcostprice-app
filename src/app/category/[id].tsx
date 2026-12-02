import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PostList } from '../../components/PostList';
import { getSubcategories, type Category } from '../../lib/api';
import { PARENT_CATEGORIES } from '../../lib/config';
import { usePalette } from '../../lib/theme';

export default function CategoryScreen() {
  const c = usePalette();
  const { id } = useLocalSearchParams<{ id: string }>();
  const parentId = Number(id);
  const parent = PARENT_CATEGORIES.find((p) => p.id === parentId);
  const [subs, setSubs] = useState<Category[]>([]);
  const [selected, setSelected] = useState<number>(parentId);

  useEffect(() => {
    setSelected(parentId);
    getSubcategories(parentId).then(setSubs).catch(() => setSubs([]));
  }, [parentId]);

  const chip = (label: string, value: number) => {
    const active = selected === value;
    return (
      <Pressable
        key={value}
        onPress={() => setSelected(value)}
        style={[styles.chip, { backgroundColor: active ? c.accent : c.chip, borderColor: active ? c.accent : c.border }]}
      >
        <Text style={{ color: active ? '#fff' : c.text, fontWeight: '600', fontSize: 13 }}>{label}</Text>
      </Pressable>
    );
  };

  const header = (
    <View style={styles.header}>
      {parent ? (
        <Pressable
          onPress={() => router.push({ pathname: '/article/[id]', params: { id: '0', slug: parent.pillarSlug } })}
          style={[styles.pillar, { backgroundColor: c.accentSoft, borderColor: c.border }]}
        >
          <Text style={[styles.pillarLabel, { color: c.accent }]}>START HERE</Text>
          <Text style={[styles.pillarTitle, { color: c.text }]}>The complete {parent.short.toLowerCase()} cost guide for 2027</Text>
        </Pressable>
      ) : null}
      {subs.length > 0 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {chip('All', parentId)}
          {subs.map((s) => chip(s.name, s.id))}
        </ScrollView>
      ) : null}
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ title: parent?.name ?? 'Category' }} />
      <PostList key={selected} category={selected} header={header} emptyText="No guides in this section yet." />
    </>
  );
}

const styles = StyleSheet.create({
  header: { gap: 12, marginBottom: 8 },
  pillar: { borderRadius: 14, borderWidth: StyleSheet.hairlineWidth, padding: 14, gap: 4 },
  pillarLabel: { fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  pillarTitle: { fontSize: 16, fontWeight: '700' },
  chips: { gap: 8, paddingRight: 8 },
  chip: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
});
