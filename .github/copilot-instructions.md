# Expo React Native Project - Copilot Instructions

## Project Overview

This is a React Native mobile app built with **Expo SDK 55**, TypeScript, and expo-router for file-based routing. The app supports iOS, Android, and web platforms with a consistent UI across native and web environments.

**Key Technologies:**

- **Framework**: Expo + React Native (v0.83.4)
- **Routing**: expo-router (file-based routing from `src/app/`)
- **Navigation**: React Navigation with bottom tab navigation
- **UI Patterns**: Separate platform variants (native/web) via file suffixes
- **Styling**: CSS Modules + React Native inline styles with theme support
- **Animations**: React Native Reanimated + Gesture Handler
- **Type Safety**: TypeScript with strict mode enabled

## Project Structure

```
src/
├── app/                    # expo-router file-based routes
│   ├── _layout.tsx        # Root layout with theme provider
│   ├── index.tsx          # Home tab screen
│   └── explore.tsx        # Explore tab screen
├── components/            # Reusable UI components
│   ├── app-tabs.tsx       # Tab navigation component
│   ├── app-tabs.web.tsx   # Web-specific tab variant
│   ├── animated-icon.tsx  # Native animated component
│   ├── animated-icon.web.tsx  # Web variant
│   ├── themed-text.tsx    # Theme-aware text component
│   ├── themed-view.tsx    # Theme-aware view component
│   └── ui/                # Primitive UI components
├── constants/
│   └── theme.ts           # Centralized color and font definitions
├── hooks/
│   ├── use-color-scheme.ts   # Native color scheme hook
│   ├── use-color-scheme.web.ts
│   └── use-theme.ts       # Theme utilities
└── global.css             # Global CSS (Nativewind base or resets)

assets/
├── images/
│   └── tabIcons/          # Tab icon images
└── expo.icon/             # App icon configuration
```

## Key Conventions

### 1. **Platform-Specific Code**

Use `.web.tsx` suffix for web-specific implementations, `.ios.tsx` for iOS, etc. The build system automatically selects the correct file.

```
component-name.tsx      # Shared/native implementation
component-name.web.tsx  # Web-specific variant
```

### 2. **Theme & Color System**

- All colors are defined in `src/constants/theme.ts`
- Import `Colors` type: `import { Colors } from '@/constants/theme'`
- Always use theme-aware components (`ThemedView`, `ThemedText`) instead of plain `View`/`Text`
- Access color scheme: `const scheme = useColorScheme()` → key into `Colors` object

**Example:**

```typescript
const scheme = useColorScheme();
const colors = Colors[scheme === "unspecified" ? "light" : scheme];
const primaryColor = colors.text; // Dynamic light/dark support
```

### 3. **Path Aliases**

Use the configured aliases to avoid relative imports:

- `@/*` → `src/` (e.g., `@/components/button`, `@/hooks/use-theme`)
- `@/assets/*` → `assets/` (e.g., `@/assets/images/logo.png`)

### 4. **Styling**

- **CSS Modules**: Name files `[component].module.css` for scoped styles
- **Inline Styles**: Use React Native inline styles for simple properties
- **Web-only CSS**: Use CSS Modules; React Native doesn't support all CSS features
- **Avoid**: Platform-specific CSS parsing in inline styles

### 5. **Component Structure**

- Place reusable components in `src/components/`
- Use `src/components/ui/` for primitive/foundational components
- Screen-specific logic lives in `src/app/` (route files)
- Non-UI logic (utilities, services) should have dedicated directories if needed

### 6. **Routing**

Uses expo-router file-based routing:

- `src/app/index.tsx` → `/` (home tab)
- `src/app/explore.tsx` → `/explore` (explore tab)
- Route groups (optional): nest folders with parentheses, e.g., `src/app/(auth)/login.tsx`

## Build & Development Workflow

**Available NPM Scripts:**

```bash
npm start          # Start dev server (interactive selection: Android/iOS/web)
npm run android    # Run on Android emulator
npm run ios        # Run on iOS simulator
npm run web        # Run web version
npm run lint       # Run ESLint
npm run reset-project  # Reset to blank template
```

**Quick Start:**

1. `npm install` – Install dependencies
2. `npm start` – Choose platform (web for fastest feedback, Android/iOS for native)
3. Edit files in `src/` – Changes auto-reload

**Testing Setup** (not yet configured):

- Jest is available; add tests in `__tests__/` or `[component].test.ts`
- Configure jest.config.js if adding tests

## Common Development Tasks

### Add a New Screen

1. Create file in `src/app/[name].tsx`
2. Import and use themed components
3. Add tab entry in `src/components/app-tabs.tsx` if it's a tab screen

### Add a Reusable Component

1. Create in `src/components/[component-name].tsx`
2. Create platform variant if needed: `src/components/[component-name].web.tsx`
3. Import with path alias: `import Button from '@/components/button'`

### Update Theme Colors

1. Edit `src/constants/theme.ts` – add color to `Colors.light` and `Colors.dark`
2. Use in components: `const colors = Colors[scheme]`

### Fix Web-Specific Issues

1. Create `.web.tsx` variant for the problematic component
2. Remove React Native-specific APIs (e.g., `useWindowDimensions` → use CSS media queries)
3. Use web-safe equivalents (e.g., `TouchableOpacity` → `Pressable` or standard HTML buttons)

## Important Notes

- **TypeScript Strict Mode**: Enabled. Always provide proper types for props and returns.
- **React 19**: Using latest React version; be aware of no-op hooks and auto-batching.
- **Expo Constants**: Safe to use for build-time config; avoid storing secrets here.
- **Native Modules**: Stick to Expo-supported libraries. Custom native code requires EAS build.

## Anti-Patterns & Pitfalls

❌ **Don't:**

- Mix styled-components or Tailwind directly in React Native code (not supported)
- Use platform-specific code without `.ios.tsx`/`.web.tsx` suffixes when possible
- Import React Native APIs in web-only files without platform checks
- Store theme values anywhere except `src/constants/theme.ts`
- Use hardcoded colors; always go through theme

✅ **Do:**

- Use path aliases consistently
- Create platform variants for complex components
- Keep navigation config centralized in `app-tabs.tsx`
- Export TypeScript types from `theme.ts` for color selections
- Test both web and native platforms before committing

## Useful Eco-system Links

- [Expo Docs](https://docs.expo.dev/)
- [expo-router Routing Guide](https://docs.expo.dev/router/introduction/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
