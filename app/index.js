import React, { useEffect } from "react";
import { View, Image, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { getDeviceId, checkDeviceAuthorization } from "../services/deviceAuthService";

export default function Index() {
  const router = useRouter();
  
  useEffect(() => {
    let isMounted = true;

    const runStartup = async () => {
      const start = Date.now();
      let authorized = false;
      let id = "Error reading device ID";

      try {
        id = await getDeviceId();
        const result = await checkDeviceAuthorization(id);
        authorized = result.authorized;
      } catch (error) {
        // Silently handle outer errors
      }

      const elapsed = Date.now() - start;
      const remainingDelay = Math.max(0, 2800 - elapsed);
      
      setTimeout(() => {
        if (!isMounted) return;
        
        if (authorized) {
          router.replace("/home");
        } else {
          router.replace({
            pathname: "/unauthorized",
            params: { deviceId: id }
          });
        }
      }, remainingDelay);
    };

    runStartup();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/lo.jpeg")} // your logo
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F1BE", // changed to match home.js
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 140,
    height: 140,
  },
});