import { useState } from 'react';
import { Button, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

const DEFAULT_COLOR = { backgroundColor: '#FF0000' };

function generateRandomHexColor(): string {
  'worklet';
  const hex = Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, '0');
  return `#${hex}`;
}

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <View style={styles.container}>
      <Text>Each box starts red. Tap a box to change its color.</Text>
      <Button title="Add Box" onPress={() => setCount(count + 1)} />
      {Array.from({ length: count }).map((_, index) => (
        <ColorBox key={index} />
      ))}
    </View>
  );
}

function ColorBox() {
  const colorStyle = useSharedValue(DEFAULT_COLOR);

  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: colorStyle.value.backgroundColor,
  }));

  return (
    <Pressable onPress={() => {
      colorStyle.modify((current) => {
        'worklet';
        current.backgroundColor = generateRandomHexColor();
        return current;
      });
    }}>
      <Animated.View style={[animatedStyle, styles.box]} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: 100,
    height: 100,
  },
});
