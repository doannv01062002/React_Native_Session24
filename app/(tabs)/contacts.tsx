import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { Pressable, SectionList, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const sections = [
  {
    title: 'B',
    data: [
      { id: 'b1', name: 'Ái Vân' },
      { id: 'b2', name: 'Ba Nam' },
      { id: 'b3', name: 'Bảo Ngọc' },
      { id: 'b4', name: 'Bee' },
      { id: 'b5', name: 'Boss' },
    ],
  },
  {
    title: 'C',
    data: [{ id: 'c1', name: 'Cường' }],
  },
  {
    title: 'D',
    data: [],
  },
];

function ContactRow({ item }: { item: { id: string; name: string } }) {
  return (
    <Pressable className="flex-row items-center px-4 py-3 bg-white" android_ripple={{ color: '#eee' }}>
      <View className="w-12 h-12 rounded-full bg-gray-200 items-center justify-center overflow-hidden">
        <ThemedText>{item.name.charAt(0)}</ThemedText>
      </View>
      <View className="ml-4 flex-1">
        <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
      </View>
      <MaterialIcons name="call" size={20} color="#6b7280" style={{ marginRight: 12 }} />
      <MaterialIcons name="videocam" size={20} color="#6b7280" />
    </Pressable>
  );
}

export default function ContactsScreen() {
  return (
    <ThemedView style={{ flex: 1 }}>
      {/* Header / search */}
      <View className="bg-[#26a8e7] px-4 pt-10 pb-3">
        <View className="flex-row items-center">
          <View className="flex-1">
            <View className="flex-row items-center bg-white rounded-xl px-3 py-2">
              <MaterialIcons name="search" size={18} color="#9ca3af" />
              <ThemedText className="text-gray-400 ml-2">Tìm bạn bè, tin nhắn...</ThemedText>
            </View>
          </View>
          <MaterialIcons name="person-add" size={22} color="#fff" style={{ marginLeft: 12 }} />
        </View>
      </View>

      {/* Top segmented tabs under header */}
      <View className="bg-gray-100">
        <View className="flex-row items-center px-4 py-2 justify-between border-b border-gray-200">
          <Pressable className="px-2 py-1">
            <ThemedText type="defaultSemiBold">BẠN BÈ</ThemedText>
          </Pressable>
          <Pressable className="px-2 py-1">
            <ThemedText className="text-gray-500">NHÓM</ThemedText>
          </Pressable>
          <Pressable className="px-2 py-1">
            <ThemedText className="text-gray-500">OA</ThemedText>
          </Pressable>
        </View>

        {/* Quick actions placed on light background with white rows */}
        <View className="px-4 py-2">
          <Pressable className="flex-row items-center bg-white px-3 py-3 rounded-sm" android_ripple={{ color: '#f2f2f2' }}>
            <View className="w-10 h-10 rounded-full bg-blue-50 items-center justify-center">
              <MaterialIcons name="person-add" size={20} color="#2563eb" />
            </View>
            <View className="ml-3 flex-1">
              <ThemedText type="defaultSemiBold">Lời mời kết bạn</ThemedText>
              <ThemedText className="text-gray-500 text-xs">Các liên hệ có dùng Zalo</ThemedText>
            </View>
          </Pressable>

          <View className="h-2" />

          <Pressable className="flex-row items-center bg-white px-3 py-3 rounded-sm" android_ripple={{ color: '#f2f2f2' }}>
            <View className="w-10 h-10 rounded-full bg-blue-50 items-center justify-center">
              <MaterialIcons name="import-contacts" size={20} color="#2563eb" />
            </View>
            <View className="ml-3 flex-1">
              <ThemedText type="defaultSemiBold">Danh bạ máy</ThemedText>
              <ThemedText className="text-gray-500 text-xs">Các liên hệ có dùng Zalo</ThemedText>
            </View>
          </Pressable>
        </View>
      </View>

      {/* Filter pills */}
      <View className="px-4 py-3 bg-white">
        <View className="flex-row space-x-3">
          <View className="bg-gray-200 rounded-full px-4 py-1">
            <ThemedText className="text-sm">Tất cả</ThemedText>
          </View>
          <View className="bg-gray-100 rounded-full px-4 py-1">
            <ThemedText className="text-sm">Mới truy cập</ThemedText>
          </View>
        </View>
      </View>

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ContactRow item={item} />}
        renderSectionHeader={({ section: { title } }) => (
          <View className="px-4 py-2 bg-white">
            <ThemedText className="text-gray-500 text-sm">{title}</ThemedText>
          </View>
        )}
        ItemSeparatorComponent={() => <View className="h-[1px] bg-gray-100" />}
        contentContainerStyle={{ paddingBottom: 120 }}
      />
    </ThemedView>
  );
}
