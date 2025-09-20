// 📂 app/goals/create.jsx
import { useState } from "react";
import { StyleSheet, Text, TextInput, Pressable, View, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useGoals } from "../../context/GoalsContext";

const JOB_CATEGORIES = {
  Technology: ["Software Developer", "IT Support", "Data Analyst"],
  Business: ["Accountant", "Marketing Specialist", "HR Manager"],
  Healthcare: ["Nurse", "Doctor", "Pharmacist"],
  Administration: ["Office Clerk", "Receptionist", "Executive Assistant"],
  "Manual/Skilled Trades": ["Electrician", "Plumber", "Carpenter"],
  Creative: ["Graphic Designer", "Writer", "Photographer"],
};

const Create = () => {
  const [category, setCategory] = useState("");
  const [job, setJob] = useState("");
  const [showCategories, setShowCategories] = useState(false);
  const [showJobs, setShowJobs] = useState(false);

  const { addGoal } = useGoals();
  const router = useRouter();

  const handleAdd = () => {
    if (!category || !job) return;

    addGoal({ id: Date.now().toString(), category, job });
    router.push("/goals/index");
  };

  return (
    <LinearGradient colors={["#6a85b6", "#bac8e0"]} style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <SafeAreaView style={styles.safe}>
        <Text style={styles.title}>Select your Job</Text>

        <View style={styles.inputContainer}>
          <TextInput style={styles.input} placeholder="Choose a category" value={category} editable={false} />
          <Pressable style={styles.chooseButton} onPress={() => setShowCategories(!showCategories)}>
            <Text style={styles.chooseText}>Choose</Text>
          </Pressable>
        </View>

        {showCategories && (
          <View style={styles.dropdown}>
            <FlatList
              data={Object.keys(JOB_CATEGORIES)}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <Pressable style={styles.jobOption} onPress={() => { setCategory(item); setShowCategories(false); setJob(""); }}>
                  <Text style={styles.jobText}>{item}</Text>
                </Pressable>
              )}
            />
          </View>
        )}

        {category && (
          <View style={styles.inputContainer}>
            <TextInput style={styles.input} placeholder="Choose a job" value={job} editable={false} />
            <Pressable style={styles.chooseButton} onPress={() => setShowJobs(!showJobs)}>
              <Text style={styles.chooseText}>Choose</Text>
            </Pressable>
          </View>
        )}

        {showJobs && category && (
          <View style={styles.dropdown}>
            <FlatList
              data={JOB_CATEGORIES[category]}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <Pressable style={styles.jobOption} onPress={() => { setJob(item); setShowJobs(false); }}>
                  <Text style={styles.jobText}>{item}</Text>
                </Pressable>
              )}
            />
          </View>
        )}

        <Pressable style={styles.button} onPress={handleAdd}>
          <Text style={styles.buttonText}>Confirm Job Application</Text>
        </Pressable>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Create;

const styles = StyleSheet.create({
  safe: { flex: 1, width: "100%", justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", color: "white", marginBottom: 20 },
  inputContainer: { flexDirection: "row", alignItems: "center", width: "80%", backgroundColor: "#fff", borderRadius: 10, marginBottom: 15, overflow: "hidden" },
  input: { flex: 1, padding: 12, fontSize: 16 },
  chooseButton: { backgroundColor: "#34C759", paddingVertical: 10, paddingHorizontal: 14 },
  chooseText: { color: "white", fontSize: 14, fontWeight: "bold" },
  dropdown: { width: "80%", backgroundColor: "#fff", borderRadius: 10, marginBottom: 15, elevation: 4, shadowColor: "#000", shadowOpacity: 0.2, shadowRadius: 4, maxHeight: 180 },
  jobOption: { padding: 12, borderBottomWidth: 1, borderBottomColor: "#eee" },
  jobText: { fontSize: 16, color: "#333" },
  button: { width: "80%", backgroundColor: "#00AEEF", padding: 14, borderRadius: 10, alignItems: "center", marginTop: 10 },
  buttonText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
