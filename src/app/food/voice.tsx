import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { TabBar } from '@/components/TabBar';
import { Txt } from '@/components/Txt';
import { colors } from '@/theme';

/** Sample flow: nothing is recorded. "Listening" lasts a moment, then the sample analysis opens. */
export default function FoodVoice() {
  const [listening, setListening] = useState(false);

  useEffect(() => {
    if (!listening) return;
    const timer = setTimeout(() => {
      setListening(false);
      router.navigate({ pathname: '/analysis', params: { source: 'voice' } });
    }, 2500);
    return () => clearTimeout(timer);
  }, [listening]);

  return (
    <Screen title="Voice Assistant" bottomSpace={200} overlay={<TabBar mode="voice" />}>
      <View style={styles.panel}>
        <Image
          source={require('@assets/images/voice-panel.png')}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel="Tell me your food name, ingredients, and portion size. Example: I ate chicken salad with lettuce, tomato, and olive oil, about one bowl."
        />
      </View>
      <View style={styles.status}>
        {listening ? (
          <Txt size={12} color={colors.label} accessibilityLiveRegion="polite">
            Listening… (sample, no audio is recorded)
          </Txt>
        ) : null}
      </View>
      <Button label={listening ? 'Stop' : 'Start Listening'} textSize={20} onPress={() => setListening((v) => !v)} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  panel: { aspectRatio: 389 / 420, marginTop: 28 },
  image: { ...StyleSheet.absoluteFill, width: '100%', height: '100%' },
  status: { height: 32, alignItems: 'center', justifyContent: 'center' },
});
