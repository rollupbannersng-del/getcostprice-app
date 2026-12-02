import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { PostList } from '../components/PostList';
import { usePalette } from '../lib/theme';

const SUGGESTIONS = ['roof replacement', 'dental implants', 'French bulldog', 'LLC', 'kitchen remodel', 'moving'];

export default function SearchScreen() {
  const c = usePalette();
  const [text, setText] = useState('');
  const [query, setQuery] = useState('');

  // Search shortly after typing stops, so we don't hit the site on every keystroke.
  useEffect(() => {
    const t = setTimeout(() => setQuery(text.trim()), 450);
    return () => clearTimeout(t);
  }, [text]);

  return (
    <View style={[styles.flex, { backgroundColor: c.bg }]}>
      <View style={[styles.bar, { backgroundColor: c.card, borderColor: c.border }]}>
        <Ionicons name="search" size={18} color={c.muted} />
        <TextInput
          autoFocus
          value={text}
          onChangeText={setText}
          placeholder="What do you want to price?"
          placeholderTextColor={c.muted}
          returnKeyType="search"
          onSubmitEditing={() => setQuery(text.trim())}
          style={[styles.input, { color: c.text }]}
          accessibilityLabel="Search cost guides"
        />
        {text ? (
          <Pressable onPress={() => setText('')} hitSlop={10} accessibilityLabel="Clear search">
            <Ionicons name="close-circle" size={18} color={c.muted} />
          </Pressable>
        ) : null}
      </View>
      {query.length >= 2 ? (
        <PostList key={query} search={query} emptyText={`No guides match "${query}" yet.`} />
      ) : (
        <View style={styles.suggest}>
          <Text style={[styles.label, { color: c.muted }]}>Popular searches</Text>
          <View style={styles.chips}>
            {SUGGESTIONS.map((s) => (
              <Pressable key={s} onPress={() => setText(s)} style={[styles.chip, { backgroundColor: c.chip, borderColor: c.border }]}>
                <Text style={{ color: c.text }}>{s}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 10, margin: 16, marginBottom: 0, borderWidth: StyleSheet.hairlineWidth, borderRadius: 12, paddingHorizontal: 14 },
  input: { flex: 1, fontSize: 16, paddingVertical: 12 },
  suggest: { padding: 16, gap: 10 },
  label: { fontSize: 13, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
});
