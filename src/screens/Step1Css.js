import React, { useState, useRef } from 'react';
import { View, Animated } from 'react-native';
import { Title, Theory, Code, Demo, Button, s } from '../ui';

export default function Step1() {
  const [jumped, setJumped] = useState(false);
  const x = useRef(new Animated.Value(-100)).current;
  const moved = useRef(false);

  const slide = () => {
    moved.current = !moved.current;
    Animated.timing(x, { toValue: moved.current ? 100 : -100, duration: 400, useNativeDriver: true }).start();
  };

  return (<>
    <Title>Чому не працює звичний CSS?</Title>
    <Theory>У вебі достатньо transition: 0.4s. У React Native немає браузера і CSS-файлів: стилі є JS-об'єктами. Якщо змінити позицію через useState, елемент миттєво перескочить. Для плавного руху є Animated.</Theory>
    <Demo>
      <View style={[s.box, { transform: [{ translateX: jumped ? 100 : -100 }] }]} />
      <Button title="useState: стрибок" onPress={() => setJumped(!jumped)} />
      <Animated.View style={[s.box, { transform: [{ translateX: x }] }]} />
      <Button title="Animated: плавно" onPress={slide} />
    </Demo>
    <Theory head="Веб (CSS)">Браузер сам малює проміжні кадри.</Theory>
    <Code>{`.element { transition: opacity 0.4s ease; }
.element.active { opacity: 1; }`}</Code>
    <Theory head="React Native">Ми самі створюємо число і запускаємо його плавну зміну.</Theory>
    <Code>{`const opacity = useRef(new Animated.Value(0)).current;
Animated.timing(opacity, {
  toValue: 1,
  duration: 400,
  useNativeDriver: true,
}).start();`}</Code>
  </>);
}
