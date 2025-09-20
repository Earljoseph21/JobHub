import { useState } from "react";
import { StyleSheet, Text, TextInput, Pressable, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { getAuth, signOut } from "firebase/auth";

const Create = () => {
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const router = useRouter();
  const auth = getAuth();

  const handleBooking = () => {
    console.log("Tutor booked:", { subject, date, time });
    router.push("/goals");
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.push("/"); // redirect back to login page
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <LinearGradient
      colors={["#6a85b6", "#bac8e0"]}
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
    >
      <SafeAreaView style={styles.safe}>
        {/* ✅ SIGN OUT TOP RIGHT */}
        <Pressable style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>

        <Text style={styles.title}>Book a Tutor Session</Text>

        <TextInput
          style={styles.input}
          placeholder="Subject (e.g. Math, English)"
          value={subject}
          onChangeText={setSubject}
        />
        <TextInput
          style={styles.input}
          placeholder="Preferred Date (YYYY-MM-DD)"
          value={date}
          onChangeText={setDate}
        />
        <TextInput
          style={styles.input}
          placeholder="Preferred Time (e.g. 3:00 PM)"
          value={time}
          onChangeText={setTime}
        />

        <Pressable style={styles.button} onPress={handleBooking}>
          <Text style={styles.buttonText}>Confirm Tutor Booking</Text>
        </Pressable>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Create;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
    marginBottom: 20,
  },
  input: {
    width: "80%",
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#fff",
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    width: "80%",
    backgroundColor: "#00AEEF",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  // ✅ TOP RIGHT BUTTON
  signOutButton: {
    position: "absolute",
    top: 20,
    right: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: "#FF3B30",
  },
  signOutText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
});
