# Kiến Trúc Dự Án

## Tổng Quan

Dự án này được xây dựng với kiến trúc modular, scalable và maintainable cho các dự án React Native vừa và lớn.

## Kiến Trúc Tổng Thể

```
┌─────────────────────────────────────────┐
│           Presentation Layer            │
│  (Screens, Components, Navigation)      │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│          Business Logic Layer           │
│     (Hooks, Services, Redux Store)     │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│          Data Access Layer              │
│    (API Service, Storage Service)      │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│          Infrastructure Layer           │
│  (Utils, Types, Constants, Themes)     │
└─────────────────────────────────────────┘
```

## Chi Tiết Các Layer

### 1. Presentation Layer

**Mục đích**: Xử lý UI và user interactions

**Thành phần**:
- `src/screens/` - Screen components
- `src/components/` - Reusable components
- `src/navigation/` - Navigation configuration

**Nguyên tắc**:
- Components chỉ chứa presentation logic
- Business logic được delegate xuống hooks/services
- Sử dụng custom hooks để tái sử dụng logic

### 2. Business Logic Layer

**Mục đích**: Xử lý business logic và state management

**Thành phần**:
- `src/hooks/` - Custom React hooks
- `src/store/` - Redux store và slices
- `src/services/` - Business services

**Nguyên tắc**:
- Redux cho global state
- Local state cho component-specific state
- Services cho business logic tách biệt

### 3. Data Access Layer

**Mục đích**: Quản lý data fetching và storage

**Thành phần**:
- `src/services/api/` - API service với Axios
- `src/services/storage/` - Storage service với AsyncStorage
- `src/services/auth/` - Authentication service

**Nguyên tắc**:
- Centralized API calls
- Error handling tại service layer
- Token management tự động

### 4. Infrastructure Layer

**Mục đích**: Cung cấp utilities và configurations

**Thành phần**:
- `src/utils/` - Utility functions
- `src/types/` - TypeScript types
- `src/constants/` - App constants
- `src/themes/` - Theme configuration

## Data Flow

### 1. User Action Flow

```
User Action
    ↓
Component Event Handler
    ↓
Hook/Service Call
    ↓
API/Storage Service
    ↓
Redux Action Dispatch
    ↓
State Update
    ↓
Component Re-render
```

### 2. API Request Flow

```
Component/Hook
    ↓
API Service Method
    ↓
Axios Interceptor (Add Token)
    ↓
API Request
    ↓
Axios Interceptor (Handle Response)
    ↓
Error Handler (if error)
    ↓
Return Data/Error
```

### 3. Authentication Flow

```
Login Action
    ↓
Auth Service Login
    ↓
API Call
    ↓
Store Tokens & User Data
    ↓
Redux State Update
    ↓
Navigation Update
```

## State Management

### Redux Store Structure

```typescript
{
  auth: {
    user: User | null,
    token: string | null,
    isAuthenticated: boolean,
    isLoading: boolean
  },
  // Other slices...
}
```

### Redux Persist

- Chỉ persist `auth` slice
- Tự động rehydrate khi app start
- Clear khi logout

## Error Handling Strategy

### 1. API Errors
- Handled tại API service interceptors
- Converted thành standardized ApiError
- Logged với logger service

### 2. Component Errors
- ErrorBoundary component
- Fallback UI
- Error logging

### 3. User-Facing Errors
- Friendly error messages
- Error constants
- Toast notifications (có thể thêm)

## Type Safety

### Type Definitions
- Centralized trong `src/types/`
- Exported và reused
- Strict TypeScript mode

### Navigation Types
- Type-safe navigation với React Navigation
- Param list types
- Route name types

## Testing Strategy

### Unit Tests
- Utils functions
- Redux reducers
- Custom hooks

### Integration Tests
- API services
- Navigation flows
- Redux actions

### E2E Tests
- Critical user flows
- Authentication flow
- Main features

## Performance Considerations

### Code Splitting
- Lazy loading screens
- Dynamic imports
- Route-based splitting

### Optimization
- React.memo cho expensive components
- useMemo/useCallback khi cần
- Image optimization
- List virtualization

### Caching
- Redux Persist cho state
- API response caching (có thể thêm)
- Image caching

## Security

### Token Management
- Secure storage với AsyncStorage
- Automatic token refresh
- Token expiration handling

### Input Validation
- Client-side validation
- Server-side validation (API)
- Sanitization

### API Security
- HTTPS only
- Token-based authentication
- Request signing (nếu cần)

## Scalability

### Adding New Features

1. **New Screen**:
   - Tạo screen trong `src/screens/`
   - Thêm route trong navigation
   - Update types

2. **New API Endpoint**:
   - Thêm method trong API service
   - Tạo types nếu cần
   - Handle errors

3. **New Redux Slice**:
   - Tạo slice trong `src/store/slices/`
   - Add to root reducer
   - Export actions

4. **New Component**:
   - Tạo trong `src/components/`
   - Export từ index
   - Add types nếu cần

## Best Practices

1. **Separation of Concerns**: Mỗi layer có trách nhiệm riêng
2. **DRY Principle**: Tái sử dụng code qua hooks, utils, components
3. **Type Safety**: Luôn sử dụng TypeScript types
4. **Error Handling**: Luôn handle errors properly
5. **Logging**: Log important events và errors
6. **Testing**: Test critical paths
7. **Documentation**: Document complex logic
8. **Code Review**: Review code trước khi merge

