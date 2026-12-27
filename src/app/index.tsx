import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Image, Pressable, StyleSheet } from 'react-native';

const next = () => router.replace('/onboarding');

export default function Splash() {
  useEffect(() => {
    const timer = setTimeout(next, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Pressable style={styles.fill} onPress={next} accessibilityLabel="Ediblix">
      <LinearGradient colors={['#52C1F8', '#157DF2']} style={[styles.fill, styles.center]}>
        <Image source={require('@assets/images/logo.png')} style={styles.logo} />
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  center: { alignItems: 'center', justifyContent: 'center' },
  logo: { width: 238, height: 232 },
});
