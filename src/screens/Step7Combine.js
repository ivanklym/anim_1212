import React, { useRef, useEffect } from 'react';
import { Animated } from 'react-native';
import { Title, Theory, Code, Demo, Button, Row, s } from '../ui';

export default function Step7() {
  const v = useRef([0, 1, 2].map(() => new Animated.Value(0))).current;
  const running = useRef(null);

  const go = (type) => {
    running.current?.stop();
    v.forEach((a) => a.setValue(0));
    const list = v.map((a) => Animated.timing(a, { toValue: 1, duration: 700, useNativeDriver: true }));
    running.current =
      type === 'stagger' ? Animated.stagger(150, list)
      : type === 'loop' ? Animated.loop(Animated.parallel(list))
      : Animated[type](list);
    running.current.start();
  };
  useEffect(() => () => running.current?.stop(), []);

  return (<>
    <Title>Комбінації та правила</Title>
    <Theory head="parallel">Усі одночасно; група завершується разом із найдовшою.</Theory>
    <Theory head="sequence">Строго по черзі.</Theory>
    <Theory head="stagger">З невеликою паузою між стартами.</Theory>
    <Theory head="loop">Нескінченне повторення: індикатори, пульсація.</Theory>
    <Demo>
      {v.map((a, i) => (
        <Animated.View key={i} style={[s.box, { transform: [{ translateX: a.interpolate({ inputRange: [0, 1], outputRange: [-100, 100] }) }] }]} />
      ))}
      <Row>{['parallel', 'sequence', 'stagger', 'loop'].map((t) => <Button key={t} title={t} onPress={() => go(t)} />)}</Row>
    </Demo>
    <Code>{`Animated.stagger(150, [anim1, anim2, anim3]).start();`}</Code>
    <Theory head="✅ З useNativeDriver: true можна">opacity і transform: translateX, translateY, scale, rotate. Вони не змінюють розміри сусідніх блоків.</Theory>
    <Theory head="❌ Не можна">width, height, backgroundColor, color, padding, margin, borderRadius, flex. Буде помилка; для них ставте false.</Theory>
    <Theory head="Що далі">LayoutAnimation: плавні акордеони та видалення зі списку. Reanimated: складні жести й свайпи (бібліотеку треба мати встановленою в проєкті).</Theory>
  </>);
}
