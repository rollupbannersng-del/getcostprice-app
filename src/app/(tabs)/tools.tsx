import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { TOOLS } from '../../lib/config';
import { usePalette } from '../../lib/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

export default function ToolsScreen() {
  const c = usePalette();
  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={styles.list}>
      <Text style={[styles.intro, { color: c.muted }]}>
        Free estimators built on the same US price research as our guides. Results are estimates; get written quotes before you commit.
      </Text>
      {TOOLS.map((tool) => (
        <Pressable
          key={tool.slug}
          onPress={() => router.push({ pathname: '/tool/[slug]', params: { slug: tool.slug } })}
          style={({ pressed }) => [styles.row, { backgroundColor: c.card, borderColor: c.border, opacity: pressed ? 0.85 : 1 }]}
        >
          <View style={[styles.iconWrap, { backgroundColor: c.accentSoft }]}>
            <Ionicons name={tool.icon as IconName} size={22} color={c.accent} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.title, { color: c.text }]}>{tool.title}</Text>
            <Text style={[styles.blurb, { color: c.muted }]}>{tool.blurb}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={c.muted} />
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 10 },
  intro: { fontSize: 14, lineHeight: 20, marginBottom: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 14, borderWidth: StyleSheet.hairlineWidth, padding: 14 },
  iconWrap: { width: 42, height: 42, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '700' },
  blurb: { fontSize: 13, marginTop: 2, lineHeight: 18 },
});
