import React, { useEffect, useState } from "react";
import { LayoutContext } from "./LayoutContext";

const LayoutProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);
    const [editIndex, setEditIndex] = useState(null);


  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const login = (username, password) => {
    const userData = { username, password };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    setTasks([]);
    localStorage.removeItem("user");
    localStorage.removeItem("tasks");
  };

  // ======= تسک‌ها =======
 
  // بارگذاری تسک‌ها هنگام ورود کاربر
  useEffect(() => {
    if (user) {
      const savedTasks = localStorage.getItem("tasks");
      if (savedTasks) setTasks(JSON.parse(savedTasks));
    }
  }, [user]);

  const saveTasks = (newTasks) => {
    setTasks(newTasks);
    localStorage.setItem("tasks", JSON.stringify(newTasks));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim() || !user) return;

    let newTasks;
    if (editIndex !== null) {
      newTasks = [...tasks];
      newTasks[editIndex] = { ...newTasks[editIndex], text: task };
      setEditIndex(null);
    } else {
      newTasks = [...tasks, { text: task, completed: false }];
    }

    saveTasks(newTasks);
    setTask("");
  };

  const handleDelete = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    saveTasks(newTasks);
  };

  const handleEdit = (index) => {
    setTask(tasks[index].text);
    setEditIndex(index);
  };

  const toggleComplete = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    saveTasks(newTasks);
  };

  return (
    <LayoutContext.Provider
      value={{
       toggleComplete,
       login,
       logout,
       user,
       handleEdit,
       handleDelete,
       handleSubmit,
       task,
       setTask,
       tasks,
       setTasks,
       editIndex,
       setEditIndex
      }}
    >
      {children}
    </LayoutContext.Provider>
  );
};

export default LayoutProvider;