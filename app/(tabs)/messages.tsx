import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { FlatList, Pressable, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const conversations = [
  {
    id: '1',
    title: 'Media Box',
    subtitle: 'Zing MP3: [APP] Hãy để KAKA khai...',
    time: '',
    unread: true,
  },
  {
    id: '2',
    title: 'Thời Tiết',
    subtitle: 'Chất lượng không khí Sài Gòn...',
    time: '5 giờ',
    unread: true,
  },
  {
    id: '3',
    title: 'Cộng đồng Game Online',
    subtitle: 'Thư Giãn Sảng Khoái Cùng Crazy...',
    time: 'T4',
    unread: false,
  },
  {
    id: '4',
    title: 'ZaloPay',
    subtitle: 'Bạn có voucher Hóa đơn! Giảm 50K...',
    time: 'T2',
    unread: true,
  },
  {
    id: '5',
    title: 'Zalo Sticker',
    subtitle: 'ỪA ĐANG CHƠI DZUI TỰ NHIÊN KHỊA?...',
    time: 'T2',
    unread: false,
  },
];

function ConversationItem({ item }: { item: typeof conversations[number] }) {
  return (
    <Pressable className="flex-row items-center p-4 bg-white" android_ripple={{ color: '#eee' }}>
      <View className="w-12 h-12 rounded-full bg-blue-100 items-center justify-center">
        <MaterialIcons name="account-circle" size={30} color="#2b6cb0" />
      </View>
      <View className="flex-1 ml-3">
        <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
        <ThemedText className="text-gray-500 mt-1">{item.subtitle}</ThemedText>
      </View>
      <View className="items-end">
        <ThemedText className="text-gray-400 text-xs">{item.time}</ThemedText>
        {item.unread ? (
          <View className="mt-2 bg-red-500 rounded-full w-6 h-6 items-center justify-center overflow-hidden">
            <ThemedText className="text-white text-[9px] leading-4">N</ThemedText>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

export default function MessagesScreen() {
  return (
    <ThemedView style={{ flex: 1 }}>
      {/* Header */}
      <View className="bg-[#26a8e7] px-4 pt-10 pb-3">
        <View className="flex-row items-center">
          <View className="flex-1">
            <View className="flex-row items-center bg-white rounded-xl px-3 py-2">
              <MaterialIcons name="search" size={18} color="#9ca3af" />
              <ThemedText className="text-gray-400 ml-2">Tìm kiếm</ThemedText>
            </View>
          </View>
          <MaterialIcons name="add" size={24} color="#fff" style={{ marginLeft: 12 }} />
        </View>
      </View>

      {/* Pinned cloud item */}
      <View className="bg-white px-4 py-3 border-b border-gray-200 flex-row items-center">
        <View className="w-10 h-10 rounded-full bg-blue-50 items-center justify-center">
          <MaterialIcons name="cloud" size={22} color="#3b82f6" />
        </View>
        <View className="ml-3 flex-1">
          <ThemedText type="defaultSemiBold">Cloud của tôi</ThemedText>
          <ThemedText className="text-gray-500 text-xs">Cuộc trò chuyện này đang được ghim</ThemedText>
        </View>
        <MaterialIcons name="edit" size={18} color="#9ca3af" />
      </View>

      {/* Conversation list */}
      <FlatList
        data={conversations}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <ConversationItem item={item} />}
        ItemSeparatorComponent={() => <View className="h-[1px] bg-gray-100" />}
        contentContainerStyle={{ paddingBottom: 120 }}
      />
    </ThemedView>
  );
}
