import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../stores/authStore';
import { theme } from '../theme';

type GardenService = {
  id: number;
  name: string;
  price: string;
  duration: string;
  description: string;
};

type ClientSummary = {
  id: number;
  name: string;
  service: string;
  status: string;
};

type WorkerSummary = {
  id: number;
  name: string;
  specialty: string;
  availability: string;
};

type ScheduleItem = {
  id: number;
  day: string;
  time: string;
  client: string;
  service: string;
};

type DashboardData = {
  services: GardenService[];
  clients: ClientSummary[];
  workers: WorkerSummary[];
  schedules: ScheduleItem[];
};

const getDashboardData = async (): Promise<DashboardData> => {
  return {
    services: [
      {
        id: 1,
        name: 'Poda ornamental',
        price: '€65',
        duration: '1.5 h',
        description: 'Recorte estético y mantenimiento de forma para jardines y patios.',
      },
      {
        id: 2,
        name: 'Mantenimiento semanal',
        price: '€90',
        duration: '2 h',
        description: 'Corte de césped, limpieza de bordes y cuidado general del jardín.',
      },
      {
        id: 3,
        name: 'Instalación paisajística',
        price: '€180',
        duration: '4 h',
        description: 'Diseño y plantación de zonas verdes con materiales de calidad.',
      },
    ],
    clients: [
      { id: 1, name: 'María López', service: 'Mantenimiento semanal', status: 'Activo' },
      { id: 2, name: 'Hogar Verde', service: 'Poda ornamental', status: 'Pendiente' },
      { id: 3, name: 'Canal Sol', service: 'Paisajismo', status: 'Finalizado' },
    ],
    workers: [
      { id: 1, name: 'Alejandro', specialty: 'Jardinería ornamental', availability: 'Disponible' },
      { id: 2, name: 'Sofía', specialty: 'Paisajismo', availability: 'En ruta' },
      { id: 3, name: 'Pablo', specialty: 'Mantenimiento', availability: 'Disponible' },
    ],
    schedules: [
      { id: 1, day: 'Lunes', time: '09:00', client: 'María López', service: 'Corte de césped' },
      { id: 2, day: 'Miércoles', time: '11:30', client: 'Hogar Verde', service: 'Poda ornamental' },
      { id: 3, day: 'Viernes', time: '15:00', client: 'Canal Sol', service: 'Instalación de césped' },
    ],
  };
};

export function HomeScreen(): React.JSX.Element {
  const user = useAuthStore((state) => state.user);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['garden-dashboard'],
    queryFn: getDashboardData,
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.brand} />
      </View>
    );
  }

  if (isError || !data) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>No se pudo cargar la agenda de jardinería</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hola, {user?.firstName ?? user?.username} 🌿</Text>
        <Text style={styles.subtitle}>Panel de gestión de clientes, servicios y trabajos programados.</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Servicios destacados</Text>
        {data.services.map((service) => (
          <View key={service.id} style={styles.card}>
            <Text style={styles.itemTitle}>{service.name}</Text>
            <Text style={styles.itemSubtitle}>{service.description}</Text>
            <View style={styles.metaRow}>
              <Text style={styles.tag}>{service.price}</Text>
              <Text style={styles.tag}>{service.duration}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Clientes activos</Text>
        {data.clients.map((client) => (
          <View key={client.id} style={styles.listRow}>
            <View>
              <Text style={styles.itemTitle}>{client.name}</Text>
              <Text style={styles.itemSubtitle}>{client.service}</Text>
            </View>
            <Text style={styles.statusPill}>{client.status}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Equipo de trabajo</Text>
        {data.workers.map((worker) => (
          <View key={worker.id} style={styles.listRow}>
            <View>
              <Text style={styles.itemTitle}>{worker.name}</Text>
              <Text style={styles.itemSubtitle}>{worker.specialty}</Text>
            </View>
            <Text style={styles.statusPill}>{worker.availability}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Agenda del día</Text>
        {data.schedules.map((item) => (
          <View key={item.id} style={styles.scheduleCard}>
            <Text style={styles.scheduleDay}>{item.day}</Text>
            <Text style={styles.scheduleTime}>{item.time}</Text>
            <Text style={styles.itemTitle}>{item.client}</Text>
            <Text style={styles.itemSubtitle}>{item.service}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xxl,
    gap: theme.spacing.md,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  header: {
    gap: theme.spacing.xs,
    paddingTop: theme.spacing.sm,
  },
  greeting: {
    fontSize: theme.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  section: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  sectionTitle: {
    color: theme.colors.brand,
    fontSize: theme.fontSize.sm,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  card: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    gap: theme.spacing.xs,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  itemTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: '600',
    color: theme.colors.text,
  },
  itemSubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textSecondary,
  },
  metaRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.xs,
  },
  tag: {
    backgroundColor: theme.colors.primary,
    color: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: theme.fontSize.xs,
    fontWeight: '700',
  },
  listRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  statusPill: {
    backgroundColor: theme.colors.success,
    color: '#052e16',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    fontSize: theme.fontSize.xs,
    fontWeight: '700',
  },
  scheduleCard: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: theme.spacing.xs,
  },
  scheduleDay: {
    color: theme.colors.brand,
    fontWeight: '700',
    fontSize: theme.fontSize.sm,
  },
  scheduleTime: {
    color: theme.colors.textSecondary,
    fontSize: theme.fontSize.sm,
  },
  errorText: {
    color: theme.colors.danger,
    fontSize: theme.fontSize.md,
  },
});
