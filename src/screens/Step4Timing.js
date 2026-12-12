import React, { useState, useRef, useEffect } from 'react';
import { Text, Animated, Easing } from 'react-native';
import { Title, Theory, Code, Demo, Button, Row, s } from '../ui';

const EASINGS = {
  linear: Easing.linear,
  'out(cubic)': Easing.out(Easing.cubic),
  'in(cubic)': Easing.in(Easing.cubic),
  bounce: Easing.bounce,
};

export default function Step4() {
  const p = useRef(new Animated.Value(0)).current;
  const [duration, setDuration] = useState(600);
  const [easing, setEasing] = useState('out(cubic)');

  const play = () => {
    p.setValue(0);
    Animated.timing(p, { toValue: 1, duration, easing: EASINGS[easing], useNativeDriver: true }).start();
  };
  useEffect(play, [duration, easing]);
  const translateY = p.interpolate({ inputRange: [0, 1], outputRange: [60, 0] });

  return (<>
    <Title>Animated.timing: рух за точний час</Title>
    <Theory>Використовуємо, коли точно відома тривалість (1000 мс = 1 с). easing задає характер руху: рівномірний, з розгоном чи гальмуванням.</Theory>
    <Demo>
      <Animated.View style={{ opacity: p, transform: [{ translateY }], backgroundColor: '#1f2937', padding: 16, borderRadius: 10, marginBottom: 50 }}>
        <Text style={s.boxText}>🔔 Нове сповіщення</Text>
      </Animated.View>
      <Row>{[300, 600, 2000].map((d) => <Button key={d} title={`${d} мс`} active={d === duration} onPress={() => setDuration(d)} />)}</Row>
      <Row>{Object.keys(EASINGS).map((k) => <Button key={k} title={k} active={k === easing} onPress={() => setEasing(k)} />)}</Row>
      <Button title="Повторити" onPress={play} />
    </Demo>
    <Code>{`Animated.timing(animValue, {
  toValue: 1,
  duration: ${duration},
  easing: Easing.${easing === 'linear' || easing === 'bounce' ? easing : easing.replace('(', '(Easing.')},
  useNativeDriver: true,
}).start();`}</Code>
  </>);
}
