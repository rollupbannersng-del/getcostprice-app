import Ionicons from '@expo/vector-icons/Ionicons';
import Constants from 'expo-constants';
import * as WebBrowser from 'expo-web-browser';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { INFO_PAGES, SITE_URL } from '../lib/config';
import { usePalette } from '../lib/theme';

export default function AboutScreen() {
  const c = usePalette();
  const version = Constants.expoConfig?.version ?? '1.0.0';
  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={styles.content}>
      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
        <Text style={[styles.h1, { color: c.text }]}>GetCostPrice</Text>
        <Text style={[styles.p, { color: c.muted }]}>
          Know the cost before you buy, build, or begin. Our editorial team researches US prices from government fee
          schedules, manufacturers, retailers and providers, and links the sources in every guide.
        </Text>
        <Text style={[styles.note, { color: c.muted }]}>
          Prices are estimates for planning and can change. Always get written quotes and confirm medical, legal, tax and
          insurance details with a licensed professional.
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border, paddingVertical: 4 }]}>
        {INFO_PAGES.map((page, i) => (
          <Pressable
            key={page.path}
            onPress={() => WebBrowser.openBrowserAsync(SITE_URL + page.path).catch(() => {})}
            style={[styles.row, i < INFO_PAGES.length - 1 && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: c.border }]}
          >
            <Text style={[styles.rowText, { color: c.text }]}>{page.title}</Text>
            <Ionicons name="open-outline" size={16} color={c.muted} />
          </Pressable>
        ))}
      </View>

      <Text style={[styles.version, { color: c.muted }]}>Version {version}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 14 },
  card: { borderRadius: 14, borderWidth: StyleSheet.hairlineWidth, padding: 16, gap: 10 },
  h1: { fontSize: 22, fontWeight: '800' },
  p: { fontSize: 15, lineHeight: 22 },
  note: { fontSize: 13, lineHeight: 19, fontStyle: 'italic' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 },
  rowText: { fontSize: 15 },
  version: { textAlign: 'center', fontSize: 12 },
});
