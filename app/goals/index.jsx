  // 📂 app/goals/index.jsx
  import { StyleSheet, Text, View, Pressable, FlatList } from "react-native";
  import { SafeAreaView } from "react-native-safe-area-context";
  import { useGoals } from "../../context/GoalsContext"; // ✅ correct path
  import { useRouter } from "expo-router";
  import { LinearGradient } from "expo-linear-gradient";

  const Goals = () => {
    const { goals, deleteGoal } = useGoals();
    const router = useRouter();

    const renderGoal = ({ item }) => (
      <LinearGradient
        colors={["#6C63FF", "#4E9FFF"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <Text style={styles.goalName}>{item.job || "Unnamed Tutor"}</Text>
        <Text style={styles.category}>Category: {item.category || "N/A"}</Text>

        <View style={styles.actions}>
          <Pressable
            onPress={() => router.push(`/goals/updategoals?id=${item.id}`)}
            style={({ pressed }) => [styles.button, styles.editButton, pressed && { opacity: 0.8 }]}
          >
            <Text style={styles.buttonText}>✏️ Edit</Text>
          </Pressable>

          <Pressable
            onPress={() => deleteGoal(item.id)}
            style={({ pressed }) => [styles.button, styles.deleteButton, pressed && { opacity: 0.8 }]}
          >
            <Text style={styles.buttonText}>🗑 Delete</Text>
          </Pressable>
        </View>
      </LinearGradient>
    );

    return (
      <LinearGradient colors={["#374169", "#4c5d70"]} style={{ flex: 1 }}>
        <SafeAreaView style={styles.safe}>
          <Text style={styles.title}>Your Tutor Bookings</Text>

          {goals.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No bookings yet. Tap "Create" to add one.</Text>
            </View>
          ) : (
            <FlatList
              data={goals}
              keyExtractor={(item) => item.id}
              renderItem={renderGoal}
              contentContainerStyle={styles.list}
            />
          )}
        </SafeAreaView>
      </LinearGradient>
    );
  };

  export default Goals;

  const styles = StyleSheet.create({
    safe: { flex: 1, padding: 20 },
    title: { fontSize: 26, fontWeight: "bold", textAlign: "center", marginBottom: 20, color: "#fff" },
    list: { paddingBottom: 100 },
    card: { borderRadius: 16, padding: 20, marginBottom: 16, shadowColor: "#000", shadowOpacity: 0.15, shadowOffset: { width: 0, height: 4 }, shadowRadius: 6, elevation: 5 },
    goalName: { fontSize: 20, fontWeight: "bold", color: "#fff", marginBottom: 8 },
    category: { fontSize: 16, color: "#eee", marginBottom: 16 },
    actions: { flexDirection: "row", justifyContent: "space-between" },
    button: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 25 },
    editButton: { backgroundColor: "#34C759" },
    deleteButton: { backgroundColor: "#FF3B30" },
    buttonText: { color: "white", fontWeight: "600", fontSize: 16 },
    empty: { flex: 1, justifyContent: "center", alignItems: "center" },
    emptyText: { fontSize: 18, color: "#ccc", textAlign: "center", marginTop: 50 },
    createButton: { position: "absolute", bottom: 30, right: 30, backgroundColor: "#34C759", padding: 16, borderRadius: 50 },
    createText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  });
