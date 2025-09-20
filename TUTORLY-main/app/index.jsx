import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function Home() {
  const [user, setUser] = useState(undefined);
  const router = useRouter();

  // Track login state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser || null);
    });
    return unsubscribe;
  }, []);

  // Redirect unauthenticated users
  useEffect(() => {
    if (user === null) {
      router.replace("/authentication/auth");
    }
  }, [user]);

  if (user === undefined) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={{ color: "white", marginTop: 10 }}>
          Checking session...
        </Text>
      </View>
    );
  }

  return (
    <LinearGradient
      colors={["#73a7b8ff", "#3c58a5ff", "#434266ff"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      <Text style={styles.title}>Tutorly</Text>

      <Pressable
        style={styles.link}
        onPress={() => router.push("/goals")}
        accessibilityRole="button"
      >
        <Text style={styles.linkText}>View Your Tutor</Text>
      </Pressable>

      <Pressable
        style={styles.link}
        onPress={() => router.push("/goals/create")}
        accessibilityRole="button"
      >
        <Text style={styles.linkText}>Add a New Booking</Text>
      </Pressable>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    marginVertical: 40,
    fontSize: 28,
    fontWeight: "bold",
    color: "black",
    textAlign: "center",
  },
  link: {
    marginVertical: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 8,
  },
  linkText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#19183B",
  },
});
