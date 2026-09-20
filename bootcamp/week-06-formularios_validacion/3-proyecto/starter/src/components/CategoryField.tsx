// src/components/CategoryField.tsx
// Selector de categoría con chips, conectado a React Hook Form mediante
// Controller. Muestra que Controller no está limitado a TextInput: puede
// envolver cualquier componente controlado (aquí, un grupo de chips).

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Controller, type Control, type FieldPath, type FieldValues } from 'react-hook-form';

import { CATEGORIES } from '../services/api';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';

interface CategoryFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  errorMessage?: string;
}

export function CategoryField<T extends FieldValues>({
  control,
  name,
  label,
  errorMessage,
}: CategoryFieldProps<T>): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <View style={styles.row}>
            {CATEGORIES.map((cat) => {
              const active = value === cat;
              return (
                <Pressable
                  key={cat}
                  style={[styles.chip, active && styles.chipActive]}
                  onPress={() => onChange(cat)}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>
                    {cat}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}
      />

      <Text style={styles.error} numberOfLines={1}>
        {errorMessage ?? ''}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: SPACING.xs },
  label: { ...TYPOGRAPHY.label, textTransform: 'uppercase', letterSpacing: 0.6 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs },
  chip: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.card,
  },
  chipActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  chipText: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary },
  chipTextActive: { color: COLORS.text, fontWeight: '700' },
  error: { ...TYPOGRAPHY.error, minHeight: 16 },
});
