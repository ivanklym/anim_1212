import React, { useState, useRef } from 'react';
import { Text, Animated, Pressable } from 'react-native';
import { Title, Theory, Code, Demo, Button, Row, s } from '../ui';

export default function Step5() {
  const scale = useRef(new Animated.Value(1)).current;
  const [friction, setFriction] = useState(3);
  const [tension, setTension] = useState(40);

  const spring = () => {
    scale.setValue(0.7);
    Animated.spring(scale, { toValue: 1, friction, tension, useNativeDriver: true }).start();
  };

  return (<>
    <Title>Animated.spring: фізика пружини</Title>
    <Theory>Тут немає duration. Елемент летить до цілі, трохи проскакує її й повертається. Так кнопки здаються живими.</Theory>
    <Theory head="friction (опір)">За замовчуванням 7. Менше число дає сильніший відскок.</Theory>
    <Theory head="tension (натяг)">За замовчуванням 40. Відповідає за різкість і швидкість старту.</Theory>
    <Demo>
      <Pressable onPress={spring}>
        <Animated.View style={[s.btn, { alignSelf: 'center', marginVertical: 24, transform: [{ scale }] }]}>
          <Text style={s.btnText}>Підтвердити дію</Text>
        </Animated.View>
      </Pressable>
      <Row>{[1, 3, 7, 20].map((f) => <Button key={f} title={`friction ${f}`} active={f === friction} onPress={() => setFriction(f)} />)}</Row>
      <Row>{[10, 40, 150].map((t) => <Button key={t} title={`tension ${t}`} active={t === tension} onPress={() => setTension(t)} />)}</Row>
    </Demo>
    <Code>{`Animated.spring(scaleValue, {
  toValue: 1,
  friction: ${friction},
  tension: ${tension},
  useNativeDriver: true,
}).start();`}</Code>
  </>);
}
