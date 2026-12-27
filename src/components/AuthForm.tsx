import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { colors, fonts, useInsets } from '@/theme';

import { Backdrop } from './Backdrop';
import { Button } from './Button';
import { Icon } from './Icon';
import { Txt } from './Txt';

const enter = () => router.replace('/home');
const PROVIDERS = ['google', 'facebook', 'apple'] as const;

/** Login and registration. There is no account system yet, so any valid-looking input continues. */
export function AuthForm({ kind }: { kind: 'login' | 'register' }) {
  const { top, bottom } = useInsets();
  const login = kind === 'login';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [focus, setFocus] = useState('Email');
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);

  const submit = () => {
    const problem = !/^\S+@\S+\.\S+$/.test(email.trim())
      ? 'Enter a valid email address.'
      : !password
        ? 'Enter a password.'
        : !login && password !== confirm
          ? 'The passwords do not match.'
          : null;
    if (problem) setMessage({ text: problem, error: true });
    else enter();
  };

  const inputs = [
    { label: 'Email', value: email, set: setEmail },
    { label: 'Password', value: password, set: setPassword },
    ...(login ? [] : [{ label: 'Confirm Password', value: confirm, set: setConfirm }]),
  ];

  return (
    <View style={styles.page}>
      <StatusBar style="dark" />
      <Backdrop circles />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={[styles.content, { paddingTop: top + (login ? 81 : 69), paddingBottom: bottom + 24 }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Txt size={30} weight="bold" color={colors.primary} style={styles.center}>
            {login ? 'Login here' : 'Create Account'}
          </Txt>
          {login ? (
            <Txt size={20} weight="semibold" style={[styles.center, styles.welcome]}>
              {'Welcome back you’ve\nbeen missed!'}
            </Txt>
          ) : (
            <Txt size={14} weight="medium" style={[styles.center, styles.intro]}>
              Create an account so you can check your food against your health profile
            </Txt>
          )}

          <View style={styles.inputs}>
            {inputs.map((i) => (
              <TextInput
                key={i.label}
                value={i.value}
                onChangeText={(t) => {
                  i.set(t);
                  setMessage(null);
                }}
                onFocus={() => setFocus(i.label)}
                placeholder={i.label}
                accessibilityLabel={i.label}
                placeholderTextColor={colors.label}
                secureTextEntry={i.label !== 'Email'}
                keyboardType={i.label === 'Email' ? 'email-address' : 'default'}
                autoCapitalize="none"
                autoCorrect={false}
                onSubmitEditing={submit}
                style={[styles.input, focus === i.label && { borderColor: colors.primary }]}
              />
            ))}
          </View>

          {login ? (
            <Pressable
              onPress={() => setMessage({ text: 'Password reset is not available in this preview.', error: false })}
              accessibilityRole="button"
              style={styles.forgot}
            >
              <Txt weight="semibold" color={colors.primary}>
                Forgot your password?
              </Txt>
            </Pressable>
          ) : null}

          <View style={styles.message}>
            {message ? (
              <Txt size={12} color={message.error ? colors.error : colors.label} style={styles.center} accessibilityLiveRegion="polite">
                {message.text}
              </Txt>
            ) : null}
          </View>
          <Button label={login ? 'Sign in' : 'Sign up'} onPress={submit} height={60} textSize={20} weight="semibold" />
          <Pressable
            onPress={() => router.replace(login ? '/register' : '/login')}
            accessibilityRole="button"
            style={styles.switch}
          >
            <Txt weight="semibold" color="#494949">
              {login ? 'Create new account' : 'Already have an account'}
            </Txt>
          </Pressable>

          <Txt weight="semibold" color={colors.link} style={[styles.center, styles.or]}>
            Or continue with
          </Txt>
          <View style={styles.providers}>
            {PROVIDERS.map((p) => (
              <Pressable key={p} onPress={enter} accessibilityRole="button" accessibilityLabel={`Continue with ${p}`} style={styles.provider}>
                <Icon name={p} />
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: 'white' },
  flex: { flex: 1 },
  content: { paddingHorizontal: 41 },
  center: { textAlign: 'center' },
  welcome: { marginTop: 26 },
  intro: { marginTop: 6, paddingHorizontal: 16 },
  inputs: { marginTop: 53, gap: 26 },
  input: {
    height: 64,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.input,
    backgroundColor: colors.input,
    paddingHorizontal: 18,
    fontFamily: fonts.medium,
    fontSize: 16,
    color: colors.ink,
    outlineWidth: 0,
  },
  forgot: { alignSelf: 'flex-end', marginTop: 24 },
  message: { height: 36, justifyContent: 'center' },
  switch: { alignItems: 'center', paddingVertical: 10, marginTop: 30 },
  or: { marginTop: 54 },
  providers: { flexDirection: 'row', justifyContent: 'center', gap: 10, marginTop: 20 },
  provider: { width: 60, height: 44, borderRadius: 10, backgroundColor: '#ECECEC', alignItems: 'center', justifyContent: 'center' },
});
