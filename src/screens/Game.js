import React, { useState, useRef } from 'react';
import { View, Text, Animated, Pressable } from 'react-native';
import { Title, Theory, Demo, s } from '../ui';

const MONSTERS = ['👾', '👻', '🐙', '🤖', '🐲'];
const GOAL = 50;

export default function Game() {
  const [score, setScore] = useState(0);
  const scale = useRef(new Animated.Value(1)).current;
  const bump = useRef(new Animated.Value(1)).current;
  const bar = useRef(new Animated.Value(0)).current;

  const hit = () => {
    const next = Math.min(GOAL, score + 1);
    setScore(next);
    scale.setValue(0.6);
    bump.setValue(1.5);
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, friction: 3, useNativeDriver: true }),
      Animated.spring(bump, { toValue: 1, useNativeDriver: true }),
      Animated.timing(bar, { toValue: next / GOAL, duration: 200, useNativeDriver: true }),
    ]).start();
  };

  return (<>
    <Title>Гра: хто перший набере {GOAL}?</Title>
    <Theory>spring для удару, timing для смужки, parallel щоб запустити разом.</Theory>
    <Demo>
      <Animated.Text style={[s.title, { textAlign: 'center', transform: [{ scale: bump }] }]}>
        {score >= GOAL ? '🏆 Перемога!' : score}
      </Animated.Text>
      <View style={{ height: 10, backgroundColor: '#e5e7eb', overflow: 'hidden' }}>
        {/* scaleX замість width, щоб працював native driver */}
        <Animated.View style={{ height: 10, backgroundColor: '#10b981', transformOrigin: 'left', transform: [{ scaleX: bar }] }} />
      </View>
      <Pressable onPress={hit}>
        <Animated.Text style={{ fontSize: 110, textAlign: 'center', transform: [{ scale }] }}>
          {MONSTERS[Math.floor(score / 10) % MONSTERS.length]}
        </Animated.Text>
      </Pressable>
    </Demo>
  </>);
}
