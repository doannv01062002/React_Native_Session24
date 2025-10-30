import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';

export default function TimelineScreen() {
  return (
    <ThemedView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ThemedText type="title">Nhật kí</ThemedText>
      <ThemedText>Đây là màn hình Nhật kí (placeholder).</ThemedText>
    </ThemedView>
  );
}
