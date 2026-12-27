import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { ListRow } from '@/components/ListRow';
import { Card, Screen } from '@/components/Screen';
import { Txt } from '@/components/Txt';
import { colors } from '@/theme';

export default function UserData() {
  return (
    <Screen title="User Data">
      <Card style={styles.card}>
        <ListRow icon="userHeart" title="Personal Information" onPress={() => router.navigate('/user-data/personal')} />
        <ListRow icon="stethoscope" title="Medication" onPress={() => router.navigate('/medications')} />
        <ListRow icon="syringe" title="Disease" onPress={() => router.navigate('/diseases')} />
        <ListRow icon="hearts" title="Diet" onPress={() => router.navigate('/diets')} />
        <Pressable
          onPress={() => router.navigate({ pathname: '/analysis', params: { source: 'profile' } })}
          accessibilityRole="button"
          accessibilityLabel="Update analysis"
          style={styles.analysis}
        >
          <View style={styles.star1}>
            <Icon name="starFall" />
          </View>
          <View style={styles.star2}>
            <Icon name="starFall" />
          </View>
          <Icon name="pie" />
          <Txt color="white" style={styles.flex}>
            Analysis
          </Txt>
          <View style={styles.pill}>
            <Icon name="magic" />
            <Txt size={11} color={colors.action}>
              Update
            </Txt>
          </View>
        </Pressable>
        <View style={styles.flex} />
        <ListRow icon="network" title="Interactions List" height={71} onPress={() => router.navigate('/interactions')} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  card: { minHeight: 740, paddingTop: 34, paddingBottom: 26, gap: 12 },
  analysis: { height: 66, borderRadius: 12, backgroundColor: colors.primary, flexDirection: 'row', alignItems: 'center', gap: 6, paddingLeft: 9, paddingRight: 13, overflow: 'hidden' },
  pill: { width: 97, height: 30, borderRadius: 15, backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  star1: { position: 'absolute', right: 98, top: 0 },
  star2: { position: 'absolute', right: -2, bottom: 0 },
});
