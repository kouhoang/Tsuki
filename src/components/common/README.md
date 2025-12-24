# Common Components

Thư mục này chứa các components có thể tái sử dụng được sử dụng trong toàn bộ ứng dụng.

## Components

### Button

Button component với nhiều variants và sizes.

**Props**:
- `title: string` - Text hiển thị trên button
- `onPress: () => void` - Handler khi button được press
- `variant?: 'primary' | 'secondary' | 'outline' | 'text'` - Style variant
- `size?: 'small' | 'medium' | 'large'` - Size của button
- `disabled?: boolean` - Disable button
- `loading?: boolean` - Hiển thị loading state
- `style?: ViewStyle` - Custom styles
- `textStyle?: TextStyle` - Custom text styles

**Example**:
```typescript
<Button
  title="Submit"
  onPress={handleSubmit}
  variant="primary"
  size="large"
  loading={isLoading}
/>
```

### Input

Input component với label, error handling và icons.

**Props**:
- `label?: string` - Label text
- `error?: string` - Error message
- `leftIcon?: React.ReactNode` - Icon bên trái
- `rightIcon?: React.ReactNode` - Icon bên phải
- `containerStyle?: ViewStyle` - Custom container styles
- Tất cả TextInput props khác

**Example**:
```typescript
<Input
  label="Email"
  value={email}
  onChangeText={setEmail}
  error={emailError}
  keyboardType="email-address"
  autoCapitalize="none"
/>
```

### Loading

Loading indicator component.

**Props**:
- `size?: 'small' | 'large'` - Size của indicator
- `color?: string` - Custom color
- `fullScreen?: boolean` - Full screen overlay

**Example**:
```typescript
<Loading size="large" fullScreen={true} />
```

### ErrorBoundary

Error boundary component để catch React errors.

**Props**:
- `children: ReactNode` - Children components
- `fallback?: ReactNode` - Custom fallback UI

**Example**:
```typescript
<ErrorBoundary>
  <YourComponent />
</ErrorBoundary>
```

## Thêm Component Mới

Khi thêm component mới:

1. Tạo file component trong thư mục này
2. Export từ `index.ts`
3. Thêm TypeScript types nếu cần
4. Document props và usage
5. Sử dụng theme từ `useTheme` hook

