import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';

export const Title = ({ children }) => <Text style={s.title}>{children}</Text>;
export const Theory = ({ head, children }) => (
  <View style={s.card}>
    {head && <Text style={s.head}>{head}</Text>}
    <Text style={s.body}>{children}</Text>
  </View>
);
export const Code = ({ children }) => (
  <View style={s.codeBox}><Text style={s.code}>{children}</Text></View>
);
export const Demo = ({ children }) => <View style={[s.card, s.demo]}>{children}</View>;
export const Button = ({ title, onPress, active = true }) => (
  <Pressable onPress={onPress} style={[s.btn, !active && s.off]}>
    <Text style={[s.btnText, !active && { color: '#374151' }]}>{title}</Text>
  </Pressable>
);
export const Row = ({ children }) => <View style={s.row}>{children}</View>;

export const s = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', color: '#111827' },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, gap: 8 },
  head: { fontSize: 16, fontWeight: '700', color: '#111827' },
  body: { fontSize: 15, lineHeight: 22, color: '#374151' },
  codeBox: { backgroundColor: '#111827', borderRadius: 10, padding: 14 },
  code: { color: '#e5e7eb', fontSize: 12.5, lineHeight: 19, fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }) },
  demo: { alignItems: 'stretch', gap: 14, overflow: 'hidden' },
  btn: { backgroundColor: '#4f46e5', paddingVertical: 11, paddingHorizontal: 16, borderRadius: 8, alignItems: 'center' },
  off: { backgroundColor: '#e5e7eb' },
  btnText: { color: '#fff', fontWeight: '600' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  box: { width: 64, height: 64, borderRadius: 12, backgroundColor: '#4f46e5', alignSelf: 'center', alignItems: 'center', justifyContent: 'center' },
  boxText: { color: '#fff', fontWeight: '700' },
});
