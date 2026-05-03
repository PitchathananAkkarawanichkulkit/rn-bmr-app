import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      // นำทางไปยังหน้าหลักหลังจาก 3 วินาที
      router.push("/bmr");
    }, 3000);

    // เคลียร์ timer เมื่อ component ถูก unmount
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/3063/3063827.png",
        }}
        style={styles.imglogo}
      />
      <Text style={styles.TxtAppName}>BMR Calculator</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f69dcf",
  },

  TxtAppName: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#c51818",
    marginBottom: 20,
  },
  imglogo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
});
