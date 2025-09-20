// 📂 context/GoalsContext.js
import React, { createContext, useContext, useState } from "react";

const GoalsContext = createContext();

export const GoalsProvider = ({ children }) => {
  const [goals, setGoals] = useState([]);

  const addGoal = (goal) => setGoals((prev) => [...prev, goal]);
  const updateGoal = (id, updatedGoal) =>
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, ...updatedGoal } : g)));
  const deleteGoal = (id) => setGoals((prev) => prev.filter((g) => g.id !== id));

  return (
    <GoalsContext.Provider value={{ goals, addGoal, updateGoal, deleteGoal }}>
      {children}
    </GoalsContext.Provider>
  );
};

// ✅ Correctly export the hook
export const useGoals = () => {
  const context = useContext(GoalsContext);
  if (!context) throw new Error("useGoals must be used within a GoalsProvider");
  return context;
};
