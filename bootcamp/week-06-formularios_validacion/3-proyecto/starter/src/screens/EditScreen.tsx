// src/screens/EditScreen.tsx
// Formulario para editar un servicio de jardinería existente.
// Carga los datos actuales del servidor con useItemById y rellena el
// formulario con reset() dentro de un useEffect — el patrón clave de
// esta semana para formularios de edición.

import React, { useEffect } from 'react';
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
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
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
import { useItemById, useUpdateItem } from '../hooks/useItems';

type EditNavProp = NativeStackNavigationProp<RootStackParamList, 'Edit'>;
type EditRouteProp = RouteProp<RootStackParamList, 'Edit'>;

// ──────────────────────────────────────────────
// PANTALLA
// ──────────────────────────────────────────────

export function EditScreen(): React.JSX.Element {
  const navigation = useNavigation<EditNavProp>();
  const route = useRoute<EditRouteProp>();
  const { id } = route.params;

  // Obtener el servicio actual del servidor
  const { data: item, isLoading } = useItemById(id);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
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

  // Cuando el servicio se carga del servidor, rellenar el formulario.
  // Patrón clave de esta semana: reset() + useEffect
  useEffect(() => {
    if (item) {
      reset({
        name: item.name,
        category: item.category as GardenServiceFormData['category'],
        price: item.price,
        durationMinutes: item.durationMinutes,
        subtitle: item.subtitle ?? '',
      });
    }
  }, [item, reset]);

  const { mutate: updateItem, isPending } = useUpdateItem();

  function onSubmit(data: GardenServiceFormData): void {
    updateItem(
      {
        id: Number(id),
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

  const canSubmit = !isSubmitting && !isPending && isDirty;

  // Mientras carga los datos del servidor, mostrar indicador de carga
  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
      </View>
    );
  }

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
          Los campos se rellenan automáticamente con los datos actuales del
          servicio. Modifica lo que necesites y guarda.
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
            {isSubmitting || isPending
              ? <ActivityIndicator size="small" color={COLORS.background} />
              : <Text style={styles.buttonText}>Guardar cambios</Text>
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
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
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
