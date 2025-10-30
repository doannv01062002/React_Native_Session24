import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';

export default function ProfileScreen() {
  return (
    <ThemedView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ThemedText type="title">Cá nhân</ThemedText>
      <ThemedText>Đây là màn hình Cá nhân (placeholder).</ThemedText>
    </ThemedView>
  );
}
