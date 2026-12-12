import React, { useState } from 'react';
import { View, ScrollView, Text, Pressable, StyleSheet } from 'react-native';
import Step1 from './src/screens/Step1Css';
import Step2 from './src/screens/Step2Threads';
import Step3 from './src/screens/Step3Basics';
import Step4 from './src/screens/Step4Timing';
import Step5 from './src/screens/Step5Spring';
import Step6 from './src/screens/Step6Interpolate';
import Step7 from './src/screens/Step7Combine';
import Game from './src/screens/Game';

const TABS = [
  ['1. CSS', Step1], ['2. Потоки', Step2], ['3. Основа', Step3], ['4. Timing', Step4],
  ['5. Spring', Step5], ['6. Interpolate', Step6], ['7. Комбінації', Step7], ['Гра', Game],
];

export default function App() {
  const [tab, setTab] = useState(0);
  const Screen = TABS[tab][1];
  return (
    <View style={s.root}>
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.bar}>
          {TABS.map(([label], i) => (
            <Pressable key={label} onPress={() => setTab(i)} style={[s.tab, i === tab && s.active]}>
              <Text style={[s.text, i === tab && { color: '#fff' }]}>{label}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
     
      <ScrollView key={tab} contentContainerStyle={s.page}><Screen /></ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f3f4f6', paddingTop: 48 },
  bar: { padding: 10, gap: 8 },
  tab: { paddingVertical: 9, paddingHorizontal: 14, borderRadius: 8, backgroundColor: '#fff' },
  active: { backgroundColor: '#4f46e5' },
  text: { fontWeight: '600', color: '#374151' },
  page: { padding: 16, paddingBottom: 60, gap: 14 },
});
