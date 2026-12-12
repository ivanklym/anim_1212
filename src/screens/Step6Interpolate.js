import React, { useState, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import { Title, Theory, Code, Demo, s } from '../ui';

export default function Step6() {
  const progress = useRef(new Animated.Value(0.5)).current;
  const [val, setVal] = useState(0.5); 
  const width = useRef(1);

  const move = (e) => {
    const v = Math.min(1, Math.max(0, e.nativeEvent.locationX / width.current));
    progress.setValue(v);
    setVal(v);
  };
  const map = (outputRange) => progress.interpolate({ inputRange: [0, 1], outputRange });

  return (<>
    <Title>interpolate: одне число, багато стилів</Title>
    <Theory>Не треба трьох Animated.Value. interpolate бере число з inputRange і перераховує його в outputRange: пікселі, масштаб чи градуси.</Theory>
    <Demo>
      <Animated.View style={[s.box, { marginVertical: 24, opacity: map([0.2, 1]), transform: [
        { translateX: map([-100, 100]) }, { rotate: map(['0deg', '360deg']) }, { scale: map([0.6, 1.3]) },
      ] }]}>
        <Text style={s.boxText}>RN</Text>
      </Animated.View>
      <Text style={s.head}>progress: {val.toFixed(2)}</Text>
      <View
        onLayout={(e) => (width.current = e.nativeEvent.layout.width)}
        onStartShouldSetResponder={() => true}
        onResponderTerminationRequest={() => false}
        onResponderGrant={move}
        onResponderMove={move}
        style={{ height: 36, justifyContent: 'center' }}
      >
        <View pointerEvents="none" style={{ height: 8, borderRadius: 4, backgroundColor: '#e5e7eb' }}>
          <View style={{ width: `${val * 100}%`, height: 8, borderRadius: 4, backgroundColor: '#4f46e5' }} />
        </View>
      </View>
      <Text style={s.body}>
        opacity: {(0.2 + val * 0.8).toFixed(2)}{'\n'}translateX: {Math.round(-100 + val * 200)}px{'\n'}
        rotate: {Math.round(val * 360)}deg{'\n'}scale: {(0.6 + val * 0.7).toFixed(2)}
      </Text>
    </Demo>
    <Code>{`const rotate = progress.interpolate({
  inputRange: [0, 1],
  outputRange: ['0deg', '360deg'],
});`}</Code>
  </>);
}
