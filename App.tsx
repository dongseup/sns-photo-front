import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 bg-white items-center justify-center">
      <Text className="text-2xl font-bold text-blue-600 mb-4">
        PhotoApp
      </Text>
      <Text className="text-lg text-gray-600 text-center px-8">
        React Native + Expo + TailwindCSS
      </Text>
      <Text className="text-sm text-gray-500 mt-4">
        개발 환경이 성공적으로 설정되었습니다!
      </Text>
      <StatusBar style="auto" />
    </View>
  );
}
