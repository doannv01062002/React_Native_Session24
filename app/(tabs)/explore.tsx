import ParallaxScrollView from '@/components/parallax-scroll-view';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Text, TouchableOpacity, View } from 'react-native';

export default function ExploreScreen() {
  return (
    <ParallaxScrollView headerBackgroundColor={{ light: '#26a8e7', dark: '#26a8e7' }}
      headerImage={
        <View className="h-[220px] bg-[#26a8e7] px-4 pt-8">
          <View className="flex-row items-center">
            <View className="flex-1">
                <View className="flex-row items-center bg-white rounded-xl px-3 py-2">
                  <MaterialCommunityIcons name="magnify" size={18} color="#9ca3af" />
                  <Text className="text-gray-400 ml-2">Tìm kiếm</Text>
                </View>
            </View>
            <View className="flex-row items-center ml-3 space-x-3">
              <TouchableOpacity>
                <MaterialCommunityIcons name="qrcode-scan" size={22} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity>
                <MaterialCommunityIcons name="plus-box" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          <View className="mt-4">
            <View className="flex-row justify-between">
              <Text className="text-white font-semibold">Tiện ích cho bạn</Text>
              <Text className="text-white/80">Xem thêm</Text>
            </View>

            <View className="mt-3 flex-row flex-wrap justify-between">
              {[
                { label: 'Shop', icon: 'cart-outline' },
                { label: 'Home & Car', icon: 'home-outline' },
                { label: 'Sticker', icon: 'sticker-emoji' },
                { label: 'eGovernment', icon: 'domain' },
                { label: 'Ví ZaloPay', icon: 'wallet-outline' },
                { label: 'Nạp tiền ĐT', icon: 'cellphone' },
                { label: 'Trả Hóa Đơn', icon: 'file-document-outline' },
                { label: 'Fiza', icon: 'dots-grid' },
              ].map(({ label, icon }) => (
                <TouchableOpacity key={label} className="w-1/4 items-center mb-3">
                  <View className="w-14 h-14 bg-white/90 rounded-full items-center justify-center shadow-sm">
                    <MaterialCommunityIcons name={icon as any} size={22} color="#3b82f6" />
                  </View>
                  <Text className="text-white text-xs mt-1 text-center">{label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      }>
      <View className="gap-4">
        {/* Lottery card */}
        <View className="bg-[#fff3e6] rounded-2xl p-4 shadow-sm">
          <View className="flex-row justify-between items-center">
            <Text className="text-[#ff6b00] font-semibold">Dò vé số · Miền Nam</Text>
            <Text className="text-[#999] text-sm">Xem chi tiết kết quả hôm nay</Text>
          </View>
          <View className="mt-3 bg-white/60 rounded-xl p-3">
            {[
              { name: 'Đà Lạt', num: '440765' },
              { name: 'Tiền Giang', num: '864379' },
              { name: 'Kiên Giang', num: '556519' },
            ].map((row) => (
              <View key={row.name} className="flex-row justify-between items-center py-2">
                <Text className="text-[#333]">{row.name}</Text>
                <Text className="text-[#e53e3e] font-semibold">{row.num}</Text>
              </View>
            ))}
            <TouchableOpacity className="mt-2 bg-[#fdeacd] rounded-md py-2 items-center">
              <Text className="text-[#b06b00]">Dò kết quả xổ số hằng ngày · Dò ngay</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Nearby section */}
        <View className="bg-white rounded-2xl p-4">
          <Text className="text-gray-700 font-semibold mb-2">Món ngon gần bạn trên Zalo Connect</Text>
          <View className="bg-gray-100 rounded-full px-3 py-2 flex-row items-center">
            <Text className="text-gray-400">🔎</Text>
            <Text className="text-gray-500 ml-2">Mật ong</Text>
          </View>

          <View className="mt-3 flex-row justify-between">
            {['Gần bạn', 'Thực phẩm', 'Đồ ăn vặt', 'Đặc sản'].map((c) => (
              <View key={c} className="items-center">
                <View className="w-12 h-12 bg-gray-50 rounded-full items-center justify-center">
                  <Text>🍽️</Text>
                </View>
                <Text className="text-xs mt-1">{c}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Spacer to show tabs below */}
        <View className="h-20" />
      </View>
    </ParallaxScrollView>
  );
}
