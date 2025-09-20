// 📂 app/goals/updategoals.jsx
import { useState } from "react";
import { StyleSheet, Text, TextInput, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGoals } from "../../context/GoalsContext"; // ✅ context path
import { useRouter, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

const UpdateGoals = () => {
  const { id, job: initialJob = "", category: initialCategory = "" } = useLocalSearchParams();
  const [job, setJob] = useState(initialJob);
  const [category, setCategory] = useState(initialCategory);

  const { updateGoal } = useGoals();
  const router = useRouter();

  // If no ID provided
  if (!id) {
    return (
      <LinearGradient colors={["#6D94C5", "#96A78D"]} style={styles.container}>
        <SafeAreaView style={styles.safe}>
          <Text style={styles.title}>Update Booking</Text>
          <Text style={styles.warning}>
            Please select a booking to edit from your list.
          </Text>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  // Update booking handler
  const handleUpdate = async () => {
    if (!job.trim() || !category.trim()) {
      alert("Please enter a valid job and category.");
      return;
    }

    await updateGoal(id, { job, category });
    router.replace("/goals/index"); // Go back to bookings list
  };

  return (
    <LinearGradient
      colors={["#6a5a6e", "#915077", "#4facfe"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      <SafeAreaView style={styles.safe}>
        <Text style={styles.title}>Update Booking</Text>

        <TextInput
          style={styles.input}
          placeholder="Job Name"
          placeholderTextColor="#aaa"
          value={job}
          onChangeText={setJob}
        />

        <TextInput
          style={styles.input}
          placeholder="Category"
          placeholderTextColor="#aaa"
          value={category}
          onChangeText={setCategory}
        />

        <Pressable
          onPress={handleUpdate}
          style={({ pressed }) => [styles.button, pressed && { opacity: 0.9 }]}
        >
          <LinearGradient
            colors={["#6C63FF", "#4E9FFF"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.buttonBackground}
          >
            <Text style={styles.buttonText}>Update Booking</Text>
          </LinearGradient>
        </Pressable>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default UpdateGoals;

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 30,
    textAlign: "center",
  },
  input: {
    width: "95%",
    maxWidth: 400,
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    width: "95%",
    maxWidth: 400,
    borderRadius: 30,
    overflow: "hidden",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  buttonBackground: {
    paddingVertical: 16,
    alignItems: "center",
    borderRadius: 30,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 18,
    textTransform: "uppercase",
  },
  warning: {
    color: "white",
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
    padding: 12,
    borderRadius: 8,
  },
});
