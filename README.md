# PhotoApp Frontend

React Native + Expo + TailwindCSS를 사용한 모바일 앱 프론트엔드입니다.

## 🚀 기술 스택

- **React Native**: 0.79.5
- **Expo**: ~53.0.20
- **TypeScript**: ~5.8.3
- **NativeWind**: ^4.1.23 (React Native용 TailwindCSS)
- **TailwindCSS**: ^3.3.2

## 📱 지원 플랫폼

- iOS
- Android
- Web (Expo Web)

## 🛠️ 개발 환경 설정

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 시작
```bash
# 모든 플랫폼
npm start

# iOS 시뮬레이터
npm run ios

# Android 에뮬레이터
npm run android

# 웹 브라우저
npm run web
```

## 📁 프로젝트 구조

```
frontend/
├── App.tsx              # 메인 앱 컴포넌트
├── app.json             # Expo 설정
├── package.json         # 의존성 및 스크립트
├── tailwind.config.js   # TailwindCSS 설정
├── metro.config.js      # Metro 번들러 설정
├── tsconfig.json        # TypeScript 설정
├── types/
│   └── nativewind.d.ts  # NativeWind 타입 정의
└── assets/              # 이미지, 폰트 등 정적 파일
```

## 🎨 스타일링

이 프로젝트는 NativeWind를 사용하여 TailwindCSS 클래스를 React Native에서 사용할 수 있습니다.

### 사용 예시
```tsx
import { View, Text } from 'react-native';

export default function MyComponent() {
  return (
    <View className="flex-1 bg-white items-center justify-center">
      <Text className="text-2xl font-bold text-blue-600">
        Hello World!
      </Text>
    </View>
  );
}
```

## 🔧 설정 파일

### TailwindCSS 설정 (tailwind.config.js)
```javascript
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### Metro 설정 (metro.config.js)
```javascript
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

module.exports = config;
```

## 📱 현재 화면

기본 화면에는 다음이 표시됩니다:
- PhotoApp 제목
- React Native + Expo + TailwindCSS 설명
- 개발 환경 설정 완료 메시지

## 🚀 다음 단계

1. 네비게이션 설정 (React Navigation)
2. 상태 관리 설정 (Redux Toolkit 또는 Zustand)
3. API 연동 (Supabase 클라이언트)
4. 인증 화면 구현
5. 메인 기능 화면 구현

## 📝 참고 자료

- [Expo 공식 문서](https://docs.expo.dev/)
- [React Native 공식 문서](https://reactnative.dev/)
- [NativeWind 공식 문서](https://www.nativewind.dev/)
- [TailwindCSS 공식 문서](https://tailwindcss.com/)
