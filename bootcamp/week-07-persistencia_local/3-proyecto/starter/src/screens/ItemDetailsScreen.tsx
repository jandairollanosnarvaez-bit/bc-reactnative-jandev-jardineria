import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { ItemDetailsScreenProps } from '../navigation/types';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';

export function ItemDetailsScreen({ route }: ItemDetailsScreenProps): React.JSX.Element {
  const { item, requestNumber } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>SOLICITUD #{requestNumber}</Text>
        <Text style={styles.title}>{item.clientName || item.title}</Text>
        <Text style={styles.status}>{item.status}</Text>
      </View>

      <View style={styles.detailGroup}>
        <Text style={styles.label}>Servicio</Text>
        <Text style={styles.value}>{item.service}</Text>
      </View>
      <View style={styles.detailGroup}>
        <Text style={styles.label}>Trabajador asignado</Text>
        <Text style={styles.value}>{item.worker}</Text>
      </View>
      <View style={styles.detailGroup}>
        <Text style={styles.label}>Notas</Text>
        <Text style={styles.value}>{item.body || 'Sin notas adicionales'}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, gap: SPACING.md },
  hero: { backgroundColor: COLORS.surface, borderRadius: RADIUS.md, padding: SPACING.lg, gap: SPACING.sm },
  eyebrow: { ...TYPOGRAPHY.caption, color: COLORS.accent },
  title: { ...TYPOGRAPHY.heading },
  status: { ...TYPOGRAPHY.caption, color: COLORS.success, textTransform: 'capitalize' },
  detailGroup: { backgroundColor: COLORS.surface, borderRadius: RADIUS.sm, padding: SPACING.md, gap: SPACING.xs },
  label: { ...TYPOGRAPHY.caption },
  value: { ...TYPOGRAPHY.body },
});
