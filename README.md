# Tsuki - React Native Project
## 📋 Mục Lục

- [Tính Năng](#tính-năng)
- [Cấu Trúc Dự Án](#cấu-trúc-dự-án)
- [Cài Đặt](#cài-đặt)
- [Cấu Hình](#cấu-hình)
- [Sử Dụng](#sử-dụng)
- [Kiến Trúc](#kiến-trúc)
- [Scripts](#scripts)
- [Best Practices](#best-practices)

## ✨ Tính Năng

### Core Features
- ✅ **React Navigation** - Navigation system với TypeScript support
- ✅ **Redux Toolkit** - State management với Redux Persist
- ✅ **API Service Layer** - Axios với interceptors và error handling
- ✅ **Authentication Service** - Complete auth flow với token management
- ✅ **Theme System** - Light/Dark theme support
- ✅ **Common Components** - Button, Input, Loading, ErrorBoundary
- ✅ **TypeScript** - Full TypeScript support với strict mode
- ✅ **Error Handling** - Centralized error handling và logging
- ✅ **Storage Service** - AsyncStorage wrapper với type safety
- ✅ **Custom Hooks** - Reusable hooks (useTheme, useDebounce, etc.)
- ✅ **Validation Utils** - Form validation utilities
- ✅ **Format Utils** - Date, currency, text formatting
- ✅ **ESLint & Prettier** - Code quality và formatting

## 📁 Cấu Trúc Dự Án

```
Tsuki/
├── src/
│   ├── components/          # Reusable components
│   │   ├── common/         # Common UI components
│   │   └── ui/             # UI-specific components
│   ├── screens/            # Screen components
│   ├── navigation/         # Navigation configuration
│   ├── services/           # Business logic services
│   │   ├── api/           # API service
│   │   ├── auth/          # Authentication service
│   │   └── storage/       # Storage service
│   ├── store/              # Redux store
│   │   └── slices/        # Redux slices
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   ├── types/              # TypeScript type definitions
│   ├── constants/          # App constants
│   ├── themes/             # Theme configuration
│   ├── config/             # Configuration files
│   └── assets/             # Images, fonts, etc.
├── android/                # Android native code
├── ios/                    # iOS native code
├── App.tsx                 # Root component
└── package.json
```

## 🚀 Cài Đặt

### Yêu Cầu

- Node.js >= 20
- React Native CLI
- Android Studio (cho Android)
- Xcode (cho iOS - macOS only)

### Bước 1: Clone và Install Dependencies

```bash
# Install npm dependencies
npm install

# Install iOS dependencies (macOS only)
cd ios && bundle install && bundle exec pod install && cd ..
```

### Bước 2: Cấu Hình Environment

Copy `.env.example` thành `.env` và điều chỉnh các giá trị:

```bash
cp .env.example .env
```

### Bước 3: Chạy App

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

## ⚙️ Cấu Hình

### Environment Variables

Tạo file `.env` trong root directory:

```env
API_BASE_URL=http://localhost:3000/api
API_TIMEOUT=30000
APP_NAME=Tsuki
ENABLE_LOGGING=true
```

### TypeScript Path Aliases

Đã cấu hình path aliases trong `tsconfig.json` và `babel.config.js`:

```typescript
import {Button} from '@components/common';
import {useTheme} from '@hooks';
import {apiService} from '@services/api';
```

### Theme Configuration

Chỉnh sửa theme trong `src/themes/index.ts`:

```typescript
import {lightTheme, darkTheme} from '@themes';
```

## 📖 Sử Dụng

### Navigation

```typescript
import {useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '@types';

const navigation = useNavigation<NavigationProp<RootStackParamList>>();
navigation.navigate('Profile');
```

### Redux Store

```typescript
import {useAppDispatch, useAppSelector} from '@hooks';
import {loginAsync} from '@store/slices/authSlice';

const dispatch = useAppDispatch();
const {user, isAuthenticated} = useAppSelector(state => state.auth);

dispatch(loginAsync({email, password}));
```

### API Calls

```typescript
import {apiService} from '@services/api';

// GET request
const response = await apiService.get<User[]>('/users');

// POST request
const response = await apiService.post<User>('/users', userData);
```

### Authentication

```typescript
import {authService} from '@services/auth';

// Login
const {user, tokens} = await authService.login({email, password});

// Check authentication
const isAuth = await authService.isAuthenticated();

// Logout
await authService.logout();
```

### Using Components

```typescript
import {Button, Input, Loading} from '@components/common';

<Button
  title="Submit"
  onPress={handleSubmit}
  variant="primary"
  loading={isLoading}
/>

<Input
  label="Email"
  value={email}
  onChangeText={setEmail}
  error={emailError}
/>
```

### Custom Hooks

```typescript
import {useTheme, useDebounce} from '@hooks';

const theme = useTheme();
const debouncedValue = useDebounce(searchTerm, 500);
```

### Utilities

```typescript
import {validateEmail, formatDate, logger} from '@utils';

// Validation
const isValid = validateEmail(email);

// Formatting
const formatted = formatDate(new Date(), 'DD/MM/YYYY');

// Logging
logger.info('User logged in', {userId: user.id});
```

## 🏗️ Kiến Trúc

### State Management

- **Redux Toolkit** cho global state
- **Redux Persist** cho persistence
- **Async Thunks** cho async operations

### API Layer

- **Axios** instance với interceptors
- Automatic token injection
- Error handling và retry logic
- Request/Response logging

### Error Handling

- Centralized error handler
- Error boundary component
- Logger service với levels
- User-friendly error messages

### Type Safety

- Full TypeScript coverage
- Strict mode enabled
- Type definitions cho navigation
- API response types

## 📜 Scripts

```bash
# Development
npm start              # Start Metro bundler
npm start:reset        # Start Metro with cache reset

# Running
npm run android        # Run on Android
npm run ios            # Run on iOS

# Code Quality
npm run lint           # Run ESLint
npm run lint:fix       # Fix ESLint errors
npm run format         # Format code with Prettier
npm run format:check   # Check code formatting
npm run type-check     # TypeScript type checking

# Testing
npm test               # Run tests
npm run test:watch     # Run tests in watch mode
npm run test:coverage  # Generate test coverage
```

## 🎯 Best Practices

### Code Organization

1. **Components**: Tách components thành common và UI-specific
2. **Screens**: Mỗi screen trong file riêng
3. **Services**: Business logic tách biệt khỏi components
4. **Types**: Centralized type definitions
5. **Constants**: Magic numbers và strings trong constants

### Naming Conventions

- **Components**: PascalCase (`Button.tsx`)
- **Hooks**: camelCase với prefix `use` (`useTheme.ts`)
- **Utils**: camelCase (`formatDate.ts`)
- **Types**: PascalCase (`User.ts`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`)

### Performance

- Sử dụng `React.memo` cho expensive components
- `useMemo` và `useCallback` khi cần
- Lazy loading cho screens lớn
- Image optimization

### Security

- Không commit `.env` file
- Secure token storage (consider react-native-keychain)
- Validate user input
- Sanitize API responses

## 🔧 Troubleshooting

### Metro Bundler Issues

```bash
npm start:reset
# Hoặc
rm -rf node_modules && npm install
```

### iOS Build Issues

```bash
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install
cd ..
```

### Android Build Issues

```bash
cd android
./gradlew clean
cd ..
```

### TypeScript Errors

```bash
npm run type-check
```

## 📚 Tài Liệu Tham Khảo

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [React Navigation](https://reactnavigation.org/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📝 License

MIT

## 🤝 Contributing

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

**Happy Coding! 🚀**
