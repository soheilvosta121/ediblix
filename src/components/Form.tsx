import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import type { Field, FieldValues } from '@/data/forms';
import { colors, fonts, softShadow } from '@/theme';

import { Button } from './Button';
import { Calendar } from './Calendar';
import { Icon } from './Icon';
import { Card } from './Screen';
import { Txt } from './Txt';

const CALENDAR_HEIGHT = 300;

type Props = {
  fields: Field[];
  initial?: FieldValues;
  submitLabel?: string;
  submitSize?: number;
  /** Leaves room for drop-downs and the calendar to open inside the card. */
  minHeight?: number;
  onSubmit: (values: FieldValues) => void;
  /** Called on each change; return true to take over (e.g. to open another form). */
  onChange?: (key: string, value: string) => boolean | void;
};

/** Renders a card of fields from a definition, validates required ones, and submits the values. */
export function Form({ fields, initial, submitLabel = 'Save', submitSize, minHeight = 647, onSubmit, onChange }: Props) {
  const [values, setValues] = useState<FieldValues>(() => {
    const start: FieldValues = {};
    for (const f of fields) start[f.key] = initial?.[f.key] ?? (f.type === 'stepper' ? String(f.start) : '');
    return start;
  });
  const [tried, setTried] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [tops, setTops] = useState<Record<string, number>>({});

  const set = (key: string, value: string) => {
    if (onChange?.(key, value)) return;
    setValues((v) => ({ ...v, [key]: value }));
  };
  const missing = (f: Field) => Boolean(f.required) && !values[f.key].trim();
  const submit = () => {
    setTried(true);
    setOpen(null);
    if (!fields.some(missing)) onSubmit(values);
  };
  const opened = fields.find((f) => f.key === open);
  const popoverTop = opened ? (tops[opened.key] ?? 0) + 48 : 0;
  // Grow the card under an open calendar: Android ignores touches outside a parent's bounds.
  const cardHeight = opened?.type === 'date' ? Math.max(minHeight, popoverTop + CALENDAR_HEIGHT + 18) : minHeight;

  return (
    <>
      <Card style={{ gap: 12, minHeight: cardHeight }}>
        {fields.map((f) => (
          <View
            key={f.key}
            onLayout={(e) => {
              const y = e.nativeEvent.layout.y;
              setTops((t) => (t[f.key] === y ? t : { ...t, [f.key]: y }));
            }}
          >
            <FieldRow
              field={f}
              value={values[f.key]}
              error={tried && missing(f)}
              onChange={(v) => set(f.key, v)}
              onToggle={() => setOpen((o) => (o === f.key ? null : f.key))}
              onFocus={() => setOpen(null)}
            />
          </View>
        ))}
        {opened ? (
          <View style={[styles.popover, { top: popoverTop }]}>
            {opened.type === 'select' ? (
              <ScrollView style={styles.options} nestedScrollEnabled keyboardShouldPersistTaps="handled">
                {opened.options.map((o) => (
                  <Pressable
                    key={o}
                    onPress={() => {
                      set(opened.key, o);
                      setOpen(null);
                    }}
                    accessibilityRole="button"
                    style={({ pressed }) => [
                      styles.option,
                      (pressed || o === values[opened.key]) && { backgroundColor: '#EDF4FF' },
                    ]}
                  >
                    <Txt size={16} color="#1D1D1D">
                      {o}
                    </Txt>
                  </Pressable>
                ))}
              </ScrollView>
            ) : (
              <Calendar
                value={values[opened.key]}
                onSelect={(v) => {
                  set(opened.key, v);
                  setOpen(null);
                }}
              />
            )}
          </View>
        ) : null}
      </Card>
      <Button label={submitLabel} textSize={submitSize} onPress={submit} style={styles.save} />
    </>
  );
}

type RowProps = {
  field: Field;
  value: string;
  error: boolean;
  onChange: (value: string) => void;
  onToggle: () => void;
  onFocus: () => void;
};

function FieldRow({ field, value, error, onChange, onToggle, onFocus }: RowProps) {
  if (field.type === 'note') {
    return (
      <View style={[styles.field, styles.note]}>
        <Txt size={12} color={colors.hint}>
          Note:
        </Txt>
        <TextInput
          value={value}
          onChangeText={onChange}
          onFocus={onFocus}
          multiline
          placeholder={field.hint}
          placeholderTextColor={colors.hint}
          accessibilityLabel="Note"
          style={[styles.input, styles.noteInput]}
        />
      </View>
    );
  }

  if (field.type === 'stepper') {
    const n = Number(value);
    return (
      <View style={[styles.field, styles.row]}>
        <Txt size={12} color={colors.label} style={styles.flex}>
          {field.label}
        </Txt>
        <Step sign="−" label={`Decrease ${field.label}`} onPress={() => onChange(String(Math.max(0, n - 1)))} />
        <Txt size={18} weight="semibold" style={styles.count}>
          {value}
        </Txt>
        <Step sign="+" label={`Increase ${field.label}`} onPress={() => onChange(String(Math.min(field.max ?? 99, n + 1)))} />
      </View>
    );
  }

  const small = field.required && !value ? 'Required' : value ? field.label : null;
  const caption = small ? (
    <Txt size={8} color={field.required && !value ? colors.error : colors.hint} style={styles.caption}>
      {small}
    </Txt>
  ) : null;
  const box = [styles.field, styles.row, error && styles.fieldError];

  return (
    <View>
      {field.type === 'text' ? (
        <View style={box}>
          {caption}
          <TextInput
            value={value}
            onChangeText={onChange}
            onFocus={onFocus}
            placeholder={field.hint ? `${field.label}: ${field.hint}` : field.label}
            placeholderTextColor={colors.label}
            keyboardType={field.numeric ? 'numeric' : 'default'}
            accessibilityLabel={field.label}
            style={[styles.input, styles.flex, styles.textInput, small ? { paddingTop: 10 } : null]}
          />
        </View>
      ) : (
        <Pressable
          onPress={onToggle}
          accessibilityRole="button"
          accessibilityLabel={value ? `${field.label}, ${value}` : field.label}
          style={box}
        >
          {caption}
          <Txt size={12} color={colors.label} numberOfLines={1} style={[styles.flex, small ? { paddingTop: 10 } : null]}>
            {value || field.label}
          </Txt>
          <Icon name={field.type === 'date' ? 'calendar' : 'arrowDown'} />
        </Pressable>
      )}
      {error ? (
        <Txt size={10} color={colors.error} style={styles.errorText}>
          {field.label} is required
        </Txt>
      ) : null}
    </View>
  );
}

function Step({ sign, label, onPress }: { sign: string; label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} hitSlop={10} accessibilityRole="button" accessibilityLabel={label} style={styles.step}>
      <Txt size={14} weight="bold" color="white" style={styles.stepText}>
        {sign}
      </Txt>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  save: { marginTop: 21 },
  flex: { flex: 1 },
  field: { backgroundColor: colors.field, borderRadius: 10, minHeight: 48, borderBottomWidth: 1, borderBottomColor: colors.field },
  fieldError: { borderBottomColor: colors.error },
  row: { flexDirection: 'row', alignItems: 'center', paddingLeft: 20, paddingRight: 12 },
  caption: { position: 'absolute', left: 20, top: 5 },
  errorText: { marginLeft: 20, marginTop: 3 },
  input: { fontFamily: fonts.regular, fontSize: 12, color: colors.label, padding: 0, outlineWidth: 0 },
  textInput: { height: 47 },
  note: { height: 189, paddingHorizontal: 20, paddingVertical: 14 },
  noteInput: { flex: 1, fontSize: 11, textAlignVertical: 'top' },
  popover: {
    position: 'absolute',
    left: 18,
    right: 18,
    backgroundColor: 'white',
    borderRadius: 10,
    overflow: 'hidden',
    zIndex: 10,
    elevation: 6,
    ...softShadow,
    boxShadow: '0px 4px 16px rgba(0,0,0,0.18)',
  },
  options: { maxHeight: 192 },
  option: { height: 48, justifyContent: 'center', paddingHorizontal: 12 },
  step: { width: 20, height: 20, borderRadius: 10, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  stepText: { lineHeight: 18 },
  count: { width: 70, textAlign: 'center' },
});
