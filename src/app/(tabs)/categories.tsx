import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PARENT_CATEGORIES } from '../../lib/config';
import { usePalette } from '../../lib/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

export default function CategoriesScreen() {
  const c = usePalette();
  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={styles.grid}>
      {PARENT_CATEGORIES.map((cat) => (
        <Pressable
          key={cat.id}
          onPress={() => router.push({ pathname: '/category/[id]', params: { id: String(cat.id) } })}
          style={({ pressed }) => [styles.tile, { backgroundColor: c.card, borderColor: c.border, opacity: pressed ? 0.85 : 1 }]}
        >
          <View style={[styles.iconWrap, { backgroundColor: c.accentSoft }]}>
            <Ionicons name={cat.icon as IconName} size={26} color={c.accent} />
          </View>
          <Text style={[styles.name, { color: c.text }]}>{cat.name}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  grid: { padding: 16, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  tile: { width: '48.5%', borderRadius: 14, borderWidth: StyleSheet.hairlineWidth, padding: 16, gap: 12, minHeight: 128 },
  iconWrap: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 15, fontWeight: '700', lineHeight: 20 },
});
