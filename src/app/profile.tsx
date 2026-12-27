import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { BlueCurve } from '@/components/BlueCurve';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import type { IconName } from '@/components/icons';
import { TabBar } from '@/components/TabBar';
import { Txt } from '@/components/Txt';
import { user } from '@/data/sample';
import { useStore } from '@/data/store';
import { colors, GUTTER, softShadow, useInsets } from '@/theme';

const INFO = {
  contact: { title: 'Contact Us', body: 'Contact details will appear here once they are set up.' },
  about: { title: 'About Us', body: 'Ediblix helps you check food against your medications, health conditions and diet. This preview uses sample data and does not give medical advice.' },
};

export default function Profile() {
  const { top, bottom } = useInsets();
  const { sounds, setSounds, reset } = useStore();
  const [info, setInfo] = useState<keyof typeof INFO | null>(null);

  const logOut = () => {
    reset();
    router.dismissAll();
    router.replace('/login');
  };

  return (
    <View style={styles.page}>
      <BlueCurve depth={218} />
      <ScrollView
        contentContainerStyle={{ paddingTop: top + 61, paddingHorizontal: GUTTER, paddingBottom: bottom + 110, gap: 8 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.avatar}>
            <Avatar size={66} />
          </View>
          <View style={styles.flex}>
            <Txt size={16} weight="medium">
              {user.name}
            </Txt>
            <Txt weight="light" numberOfLines={1}>
              {user.email}
            </Txt>
          </View>
          <Pressable
            onPress={() => router.navigate('/user-data/personal')}
            accessibilityRole="button"
            accessibilityLabel="Edit personal information"
            hitSlop={6}
          >
            <Icon name="edit" />
          </Pressable>
        </View>

        <Row icon="tileUser" label="User Data" onPress={() => router.navigate('/user-data')} />
        <Row
          icon="tileSound"
          label="Sounds"
          right={
            <Switch
              value={sounds}
              onValueChange={setSounds}
              accessibilityLabel="Sounds"
              trackColor={{ true: colors.toggle, false: '#D9D9D9' }}
              thumbColor="white"
              ios_backgroundColor="#D9D9D9"
              {...{ activeThumbColor: 'white' }}
            />
          }
        />
        <Row icon="tileContact" label="Contact Us" onPress={() => setInfo('contact')} />
        <Row icon="tileAbout" label="About Us" onPress={() => setInfo('about')} />
        <Row icon="tileLogout" label="Log Out" onPress={logOut} />
      </ScrollView>
      <TabBar active="profile" />

      <Modal visible={info !== null} transparent animationType="fade" onRequestClose={() => setInfo(null)}>
        <View style={styles.scrim}>
          <View style={styles.dialog}>
            <Txt size={18} weight="semibold">
              {info ? INFO[info].title : ''}
            </Txt>
            <Txt color={colors.label} style={styles.center}>
              {info ? INFO[info].body : ''}
            </Txt>
            <Button label="Close" onPress={() => setInfo(null)} style={styles.close} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

function Row({ icon, label, right, onPress }: { icon: IconName; label: string; right?: ReactNode; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} disabled={!onPress} accessibilityRole={onPress ? 'button' : undefined} style={styles.row}>
      <View>
        <Icon name={icon} />
        {icon === 'tileUser' ? (
          <View style={styles.person}>
            <Icon name="userHands" />
          </View>
        ) : null}
      </View>
      <Txt style={styles.flex}>{label}</Txt>
      {right}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  center: { textAlign: 'center' },
  card: { height: 129, borderRadius: 16, backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', gap: 16, paddingLeft: 18, paddingRight: 20, marginBottom: 4, ...softShadow },
  avatar: { padding: 2, borderRadius: 35, backgroundColor: 'white', boxShadow: '0px 2px 6px rgba(0,0,0,0.25)' },
  row: { height: 51, borderRadius: 12, backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', gap: 11, paddingHorizontal: 10 },
  person: { position: 'absolute', left: 5, top: 5 },
  scrim: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', padding: GUTTER },
  dialog: { backgroundColor: 'white', borderRadius: 8, padding: 24, alignItems: 'center', gap: 12 },
  close: { alignSelf: 'stretch', marginTop: 12 },
});
