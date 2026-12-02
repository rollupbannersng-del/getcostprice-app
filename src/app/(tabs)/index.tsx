import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PostList } from '../../components/PostList';
import { PARENT_CATEGORIES } from '../../lib/config';
import { usePalette } from '../../lib/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

export default function HomeScreen() {
  const c = usePalette();

  const header = (
    <View style={styles.header}>
      <Pressable
        onPress={() => router.push('/search')}
        accessibilityRole="search"
        accessibilityLabel="Search cost guides"
        style={[styles.search, { backgroundColor: c.card, borderColor: c.border }]}
      >
        <Ionicons name="search" size={18} color={c.muted} />
        <Text style={{ color: c.muted, fontSize: 15 }}>Search US cost guides</Text>
      </Pressable>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {PARENT_CATEGORIES.map((cat) => (
          <Pressable
            key={cat.id}
            onPress={() => router.push({ pathname: '/category/[id]', params: { id: String(cat.id) } })}
            style={[styles.chip, { backgroundColor: c.chip, borderColor: c.border }]}
          >
            <Ionicons name={cat.icon as IconName} size={16} color={c.accent} />
            <Text style={[styles.chipText, { color: c.text }]}>{cat.short}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <Pressable onPress={() => router.navigate('/tools')} style={[styles.promo, { backgroundColor: c.accent }]}>
        <View style={{ flex: 1 }}>
          <Text style={styles.promoTitle}>Free cost calculators</Text>
          <Text style={styles.promoText}>Roofing, HVAC, moving, closing costs and more</Text>
        </View>
        <Ionicons name="calculator" size={30} color="#fff" />
      </Pressable>

      <Text style={[styles.section, { color: c.text }]}>Latest guides</Text>
    </View>
  );

  return <PostList header={header} />;
}

const styles = StyleSheet.create({
  header: { gap: 14, marginBottom: 8 },
  search: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: StyleSheet.hairlineWidth, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12 },
  chips: { gap: 8, paddingRight: 8 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, borderWidth: StyleSheet.hairlineWidth, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  chipText: { fontSize: 14, fontWeight: '600' },
  promo: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, padding: 16, gap: 12 },
  promoTitle: { color: '#fff', fontSize: 17, fontWeight: '800' },
  promoText: { color: '#ffe4e4', fontSize: 13, marginTop: 2 },
  section: { fontSize: 20, fontWeight: '800', marginTop: 6 },
});
