// src/screens/CreateScreen.tsx
// Formulario para crear un nuevo servicio de jardinería.
// useForm + zodResolver + useCreateItem (useMutation).

import React from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { CategoryField } from '../components/CategoryField';
import {
  gardenServiceSchema,
  type GardenServiceFormData,
  type GardenServiceFormInput,
} from '../schemas/gardenServiceSchema';
import { useCreateItem } from '../hooks/useItems';

type CreateNavProp = NativeStackNavigationProp<RootStackParamList, 'Create'>;

// ──────────────────────────────────────────────
// PANTALLA
// ──────────────────────────────────────────────

export function CreateScreen(): React.JSX.Element {
  const navigation = useNavigation<CreateNavProp>();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<GardenServiceFormInput, unknown, GardenServiceFormData>({
    resolver: zodResolver(gardenServiceSchema),
    defaultValues: {
      name: '',
      category: 'Mantenimiento',
      price: 0,
      durationMinutes: 30,
      subtitle: '',
    },
  });

  const { mutate: createItem } = useCreateItem();

  function onSubmit(data: GardenServiceFormData): void {
    createItem(
      {
        name: data.name,
        category: data.category,
        price: data.price,
        durationMinutes: data.durationMinutes,
        subtitle: data.subtitle ?? '',
      },
      {
        onSuccess: () => navigation.goBack(),
      },
    );
  }

  const canSubmit = !isSubmitting;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.hint}>
          Completa los datos del nuevo servicio de jardinería.
        </Text>

        <FormField
          control={control}
          name="name"
          label="Nombre *"
          placeholder="Ej: Poda de setos"
          returnKeyType="next"
          errorMessage={errors.name?.message}
        />

        <CategoryField
          control={control}
          name="category"
          label="Categoría *"
          errorMessage={errors.category?.message}
        />

        <View style={styles.row}>
          <View style={styles.flex1}>
            <FormField
              control={control}
              name="price"
              label="Precio *"
              placeholder="45000"
              keyboardType="numeric"
              errorMessage={errors.price?.message}
            />
          </View>
          <View style={styles.flex1}>
            <FormField
              control={control}
              name="durationMinutes"
              label="Duración (min) *"
              placeholder="60"
              keyboardType="numeric"
              errorMessage={errors.durationMinutes?.message}
            />
          </View>
        </View>

        <FormField
          control={control}
          name="subtitle"
          label="Descripción"
          placeholder="Descripción opcional…"
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          errorMessage={errors.subtitle?.message}
        />

        <View style={styles.actions}>
          <Pressable
            style={[styles.button, !canSubmit && styles.buttonDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={!canSubmit}
          >
            {isSubmitting
              ? <ActivityIndicator size="small" color={COLORS.background} />
              : <Text style={styles.buttonText}>Crear servicio</Text>
            }
          </Pressable>

          <Pressable style={styles.cancel} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </Pressable>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ──────────────────────────────────────────────
// ESTILOS
// ──────────────────────────────────────────────

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  flex1: { flex: 1 },
  row: { flexDirection: 'row', gap: SPACING.md },
  container: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxl },
  hint: { ...TYPOGRAPHY.caption, fontStyle: 'italic' },
  actions: { gap: SPACING.sm, marginTop: SPACING.sm },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.45 },
  buttonText: { ...TYPOGRAPHY.body, fontWeight: '700' },
  cancel: { alignItems: 'center', padding: SPACING.sm },
  cancelText: { ...TYPOGRAPHY.body, color: COLORS.textMuted },
});
