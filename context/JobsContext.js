// 📂 context/JobsContext.js
import React, { createContext, useContext, useState } from "react";

const JobsContext = createContext();

export const JobsProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);

  const addJob = (job) => {
    setJobs((prev) => [...prev, { id: Date.now().toString(), ...job }]);
  };

  const updateJob = (id, updatedJob) => {
    setJobs((prev) =>
      prev.map((job) => (job.id === id ? { ...job, ...updatedJob } : job))
    );
  };

  const deleteJob = (id) => {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  };

  return (
    <JobsContext.Provider value={{ jobs, addJob, updateJob, deleteJob }}>
      {children}
    </JobsContext.Provider>
  );
};

export const useJobs = () => useContext(JobsContext);
