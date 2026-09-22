// src/navigation/types.ts
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { Item } from '../types';

export type RootStackParamList = {
  Home: undefined;
  Create: undefined;
  Settings: undefined;
  ItemDetails: { item: Item; requestNumber: number };
};

export type HomeScreenProps     = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type CreateScreenProps   = NativeStackScreenProps<RootStackParamList, 'Create'>;
export type SettingsScreenProps = NativeStackScreenProps<RootStackParamList, 'Settings'>;
export type ItemDetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'ItemDetails'>;
