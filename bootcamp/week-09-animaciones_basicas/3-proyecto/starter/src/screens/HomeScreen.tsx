import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  LayoutAnimation,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  UIManager,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AnimatedCard } from '../components/AnimatedCard';
import { AnimatedButton } from '../components/AnimatedButton';
import { ProgressBar } from '../components/ProgressBar';
import { COLORS, SPACING } from '../theme';
import type { Item } from '../types';
import type { RootStackParamList } from '../navigation/types';

if (Platform.OS === 'android') {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

const SAMPLE_ITEMS: Item[] = [
  {
    id: '1',
    name: 'Villa Los Pinos',
    description: 'Corte y poda del jardín principal',
    service: 'Mantenimiento semanal',
    worker: 'Ana García',
    schedule: 'Lunes 08:30',
    status: 'Confirmado',
    progress: 0.82,
  },
  {
    id: '2',
    name: 'Residencia Lomas',
    description: 'Fertilización y retiro de maleza',
    service: 'Mantenimiento premium',
    worker: 'Mateo Ruiz',
    schedule: 'Martes 10:15',
    status: 'En ruta',
    progress: 0.64,
  },
  {
    id: '3',
    name: 'Oficinas Verdeal',
    description: 'Poda ornamental y control de riego',
    service: 'Servicio corporativo',
    worker: 'Sofía Díaz',
    schedule: 'Miércoles 16:00',
    status: 'Pendiente',
    progress: 0.38,
  },
  {
    id: '4',
    name: 'Jardín del Hotel',
    description: 'Cuidado de plantas de exterior',
    service: 'Mantenimiento hotelero',
    worker: 'Luis Pérez',
    schedule: 'Viernes 09:45',
    status: 'Confirmado',
    progress: 0.91,
  },
];

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props): React.JSX.Element {
  const [items, setItems] = useState<Item[]>(SAMPLE_ITEMS);
  const itemAnims = useRef<Record<string, Animated.Value>>({});

  useEffect(() => {
    const nextMap: Record<string, Animated.Value> = {};

    items.forEach(item => {
      if (!itemAnims.current[item.id]) {
        itemAnims.current[item.id] = new Animated.Value(0);
      }
      nextMap[item.id] = itemAnims.current[item.id];
    });

    itemAnims.current = nextMap;
  }, [items]);

  useEffect(() => {
    const animations = items.map(item =>
      Animated.timing(itemAnims.current[item.id], {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      })
    );

    Animated.stagger(80, animations).start();
  }, [items]);

  const handleRemoveItem = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const handleAddItem = () => {
    const nextNumber = items.length + 1;
    const newItem: Item = {
      id: Date.now().toString(),
      name: `Cliente ${nextNumber}`,
      description: 'Servicio añadido desde la agenda del día',
      service: 'Cuidado de setos',
      worker: 'Equipo de campo',
      schedule: `Sábado ${String(8 + nextNumber).padStart(2, '0')}:30`,
      status: 'Nuevo',
      progress: Number((Math.random() * 0.8 + 0.15).toFixed(2)),
    };

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setItems(prev => [...prev, newItem]);
  };

  const renderItem = ({ item }: { item: Item }) => {
    const itemAnim = itemAnims.current[item.id] ?? new Animated.Value(0);
    itemAnims.current[item.id] = itemAnim;

    return (
      <Animated.View
        style={{
          opacity: itemAnim,
          transform: [
            {
              translateY: itemAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0],
              }),
            },
          ],
        }}
      >
        <AnimatedCard
          onPress={() => navigation.navigate('Detail', { itemId: item.id })}
          style={styles.card}
        >
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemDescription}>{item.description}</Text>
          <Text style={styles.itemMeta}>{item.service}</Text>
          <Text style={styles.itemMeta}>{item.worker} • {item.schedule}</Text>
          {item.progress !== undefined && (
            <ProgressBar progress={item.progress} label="Progreso" />
          )}
          <AnimatedButton
            label="Eliminar"
            variant="success"
            onPress={() => handleRemoveItem(item.id)}
          />
        </AnimatedCard>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Jardinería Verde</Text>
            <Text style={styles.subtitle}>{items.length} servicios activos</Text>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <AnimatedButton label="+ Añadir servicio" onPress={handleAddItem} />
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    padding: SPACING.xl,
    gap: SPACING.md,
  },
  header: {
    marginBottom: SPACING.md,
  },
  title: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  card: {
    gap: SPACING.sm,
  },
  itemName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },
  itemDescription: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  itemMeta: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  separator: {
    height: SPACING.md,
  },
  footer: {
    marginTop: SPACING.xl,
  },
});
