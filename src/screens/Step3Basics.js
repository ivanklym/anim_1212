import React, { useState, useRef } from 'react';
import { Text, Animated } from 'react-native';
import { Title, Theory, Code, Demo, Button, s } from '../ui';

export default function Step3() {
  const opacity = useRef(new Animated.Value(0)).current; // КРОК 1
  const renders = useRef(0);
  renders.current += 1;
  const [value, setValue] = useState(1);

  const withState = () => {
    let v = 0;
    const id = setInterval(() => {
      v += 0.05;
      setValue(Math.min(v, 1));
      if (v >= 1) clearInterval(id);
    }, 30);
  };
  const withAnimated = () => {
    opacity.setValue(0);
    Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }).start(); // КРОК 3
  };

  return (<>
    <Title>Три кроки до анімації</Title>
    <Theory head="Чому не useState?">Кожна зміна useState перемальовує весь компонент. Animated.Value оновлює стиль напряму, без повторного рендеру. Подивіться на лічильник.</Theory>
    <Demo>
      <Text style={s.head}>Рендерів компонента: {renders.current}</Text>
      <Animated.View style={[s.box, { opacity: value }]}><Text style={s.boxText}>state</Text></Animated.View>
      <Button title="Поява через useState" onPress={withState} />
      {/* КРОК 2: саме Animated.View */}
      <Animated.View style={[s.box, { opacity }]}><Text style={s.boxText}>Anim</Text></Animated.View>
      <Button title="Поява через Animated" onPress={withAnimated} />
    </Demo>
    <Theory head="Крок 1. Анімоване число">Не забудьте .current</Theory>
    <Code>{`const opacity = useRef(new Animated.Value(0)).current;`}</Code>
    <Theory head="Крок 2. Animated-тег">Звичайний View не розуміє анімованих чисел.</Theory>
    <Code>{`<Animated.View style={{ opacity }}>...</Animated.View>`}</Code>
    <Theory head="Крок 3. Запуск">Без .start() нічого не почнеться.</Theory>
    <Code>{`Animated.timing(opacity, {
  toValue: 1, duration: 600, useNativeDriver: true,
}).start();`}</Code>
  </>);
}
