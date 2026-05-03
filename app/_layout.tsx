import { Stack } from "expo-router";
import {Kanit_400Regular, Kanit_700Bold, useFonts} from "@expo-google-fonts/kanit";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";


export default function RootLayout() {

  //โหลด google font ที่ติดตั้งไว้ในโปรเจค
  const [fontsLoaded] = useFonts({
    Kanit_400Regular,
    Kanit_700Bold
  });

  //เช็คว่าโหลดฟอนต์เสร็จหรือยัง ถ้าโหลดเสร็จแล้วก็ไม่ต้องทำอะไรต่อ
  useEffect(() => {
    if (fontsLoaded) {
      return;
    }
  }, [fontsLoaded]);

  //ถ้ายังโหลดฟอนต์ไม่เสร็จ ให้แสดง SplashScreen อยู่
  if (!fontsLoaded) {
    return null;
  }

  return (
    <Stack screenOptions={{
      headerShown: false
    }}>
      <Stack.Screen name="index"  />
      <Stack.Screen name="bmr" />
    </Stack>
  );
}
