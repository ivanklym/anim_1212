import React, { useRef, useState } from 'react';
import { View, Text, Animated, Easing, Platform } from 'react-native';
import { Title, Theory, Code, Demo, Button, s } from '../ui';

export default function Step2() {
  const js = useRef(new Animated.Value(0)).current;
  const ui = useRef(new Animated.Value(0)).current;
  const [w, setW] = useState(0);

  const run = () => {
    js.setValue(0); ui.setValue(0);
    const to = (v, native) => Animated.timing(v, {
      toValue: w - 48, duration: 3000, easing: Easing.linear, useNativeDriver: native,
    });
    to(js, false).start();
    to(ui, true).start();
    
    setTimeout(() => {
      const end = Date.now() + 1500;
      while (Date.now() < end) {}
    }, 600);
  };

  const Track = ({ label, x, color }) => (<>
    <Text style={s.body}>{label}</Text>
    <View style={{ backgroundColor: '#f3f4f6', borderRadius: 8 }}>
      <Animated.View style={{ width: 48, height: 40, borderRadius: 8, backgroundColor: color, transform: [{ translateX: x }] }} />
    </View>
  </>);

  return (<>
    <Title>Два потоки</Title>
    <Theory head="JS-потік">Ваш код: кнопки, fetch, обробка даних, useState. Коли він зайнятий, то не встигає оновлювати кадри.</Theory>
    <Theory head="UI-потік">Малює екран і реагує на дотики. Працює окремо від JS.</Theory>
    <Theory head="Навіщо useNativeDriver: true?">Весь сценарій анімації один раз передається в UI-потік перед стартом. Далі рух плавний, навіть якщо JS зайнятий.</Theory>
    <Demo>
      <View onLayout={(e) => setW(e.nativeEvent.layout.width)} />
      {/* виклик як функції, щоб доріжки не створювались заново */}
      {Track({ label: 'Без NativeDriver (JS)', x: js, color: '#ef4444' })}
      {Track({ label: 'З NativeDriver (UI)', x: ui, color: '#10b981' })}
      <Button title="Запустити порівняння" onPress={run} />
      {Platform.OS === 'web' && <Text style={s.body}>⚠️ У браузері немає native driver. Показуйте це демо на телефоні.</Text>}
    </Demo>
    <Code>{`const end = Date.now() + 1500;
while (Date.now() < end) {} // JS «завис»`}</Code>
  </>);
}
