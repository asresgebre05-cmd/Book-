# Android setup

The mobile client uses Expo React Native. Install Node.js LTS and pnpm, then from repository root run `pnpm install` and `pnpm --filter @booknow/mobile start`. Install Expo Go on an Android device or configure Android Studio, Android SDK and a compatible JDK for a native build. Set `EXPO_PUBLIC_API_URL` to a reachable HTTPS API URL; `localhost` on a physical phone refers to the phone, not your development computer. This ZIP does not contain a signed APK/AAB.
