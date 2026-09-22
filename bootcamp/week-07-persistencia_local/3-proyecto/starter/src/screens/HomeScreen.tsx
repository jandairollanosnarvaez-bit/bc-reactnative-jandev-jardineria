import React, { useCallback } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import type { HomeScreenProps } from '../navigation/types';
import { useItems } from '../hooks/useItems';
import { usePreferences } from '../hooks/usePreferences';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Item } from '../types';

interface ItemRowProps {
  item: Item;
  compact: boolean;
  requestNumber: number;
  onPress: () => void;
}

function ItemRow({ item, compact, requestNumber, onPress }: ItemRowProps): React.JSX.Element {
  return (
    <Pressable style={[styles.row, compact && styles.rowCompact]} onPress={onPress}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>#{requestNumber}</Text>
      </View>
      <View style={styles.rowContent}>
        <Text style={styles.rowTitle} numberOfLines={compact ? 1 : 2}>
          {item.clientName || item.title}
        </Text>
        {!compact && (
          <>
            <Text style={styles.rowBody} numberOfLines={1}>{item.service}</Text>
            <Text style={styles.rowBody} numberOfLines={1}>{item.worker} · {item.status}</Text>
          </>
        )}
      </View>
    </Pressable>
  );
}

export function HomeScreen({ navigation }: HomeScreenProps): React.JSX.Element {
  const { data, isLoading, isError, refetch, isFetching } = useItems();
  const { sortOrder, compactMode, itemsPerPage } = usePreferences();

  const sortedItems = React.useMemo(() => {
    if (!data?.items) return [];
    return [...data.items].sort((a, b) =>
      sortOrder === 'asc'
        ? (a.clientName || a.title).localeCompare(b.clientName || b.title)
        : (b.clientName || b.title).localeCompare(a.clientName || a.title),
    );
  }, [data?.items, sortOrder]);

  const visibleItems = sortedItems.slice(0, itemsPerPage);
  const renderItem = useCallback(
    ({ item, index }: { item: Item; index: number }) => (
      <ItemRow
        item={item}
        compact={compactMode}
        requestNumber={index + 1}
        onPress={() => navigation.navigate('ItemDetails', { item, requestNumber: index + 1 })}
      />
    ),
    [compactMode, navigation],
  );

  if (isLoading) {
    return <View style={styles.centered}><ActivityIndicator size="large" color={COLORS.accent} /></View>;
  }

  if (isError && !data) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>No hay conexión y no hay caché disponible</Text>
        <Pressable style={styles.retryBtn} onPress={() => refetch()}>
          <Text style={styles.retryText}>Reintentar</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {data?.source === 'cache' && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>⚠️ Sin red: mostrando datos guardados localmente</Text>
        </View>
      )}
      <FlatList
        data={visibleItems}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        onRefresh={refetch}
        refreshing={isFetching && !isLoading}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={styles.listHeaderText}>
              {sortedItems.length} solicitudes · Orden: {sortOrder === 'asc' ? 'clientes A→Z' : 'clientes Z→A'}
              {compactMode ? ' · Compacto' : ''}
            </Text>
          </View>
        }
        ListEmptyComponent={<View style={styles.centered}><Text style={TYPOGRAPHY.body}>No hay solicitudes</Text></View>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: SPACING.md },
  list: { paddingVertical: SPACING.sm },
  listHeader: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs },
  listHeaderText: { ...TYPOGRAPHY.caption },
  separator: { height: 1, backgroundColor: COLORS.border, marginHorizontal: SPACING.md },
  offlineBanner: { backgroundColor: '#78350f', paddingHorizontal: SPACING.md, paddingVertical: SPACING.sm },
  offlineText: { ...TYPOGRAPHY.caption, color: '#fbbf24' },
  errorText: { ...TYPOGRAPHY.body, textAlign: 'center' },
  retryBtn: { backgroundColor: COLORS.accent, borderRadius: RADIUS.sm, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.sm },
  retryText: { ...TYPOGRAPHY.body, color: '#fff', fontWeight: '700' },
  row: { flexDirection: 'row', paddingHorizontal: SPACING.md, paddingVertical: SPACING.md, alignItems: 'flex-start', gap: SPACING.sm },
  rowCompact: { paddingVertical: SPACING.sm },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.accent, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  rowContent: { flex: 1, gap: 2 },
  rowTitle: { ...TYPOGRAPHY.body, fontWeight: '600' },
  rowBody: { ...TYPOGRAPHY.caption },
});
