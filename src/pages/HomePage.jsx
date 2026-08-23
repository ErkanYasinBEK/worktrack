import { useEffect, useState } from "react";

import Header from "../components/Header.jsx";
import StatisticsCards from "../components/StatisticsCards.jsx";
import TaskFilters from "../components/TaskFilters.jsx";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";
import { getStoredTasks, saveTasks } from "../services/localStorageService.js";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal.jsx";
import ToastNotification from "../components/ToastNotification.jsx";

const priorityOrder = {
  low: 1,
  medium: 2,
  high: 3,
};

function HomePage() {
  const [tasks, setTasks] = useState(getStoredTasks);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function handleAddTask(newTask) {
    setTasks((currentTasks) => [newTask, ...currentTasks]);
    setToastMessage("Görev başarıyla eklendi.");
  }

  function handleDeleteRequest(task) {
    setTaskToDelete(task);
  }

  function handleConfirmDelete() {
    if (!taskToDelete) {
      return;
    }

    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskToDelete.id),
    );

    setTaskToDelete(null);
    setToastMessage("Görev başarıyla silindi.");
  }

  function handleCancelDelete() {
    setTaskToDelete(null);
  }

  function handleCloseToast() {
    setToastMessage("");
  }

  function handleUpdateTaskStatus(taskId, newStatus) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task,
      ),
    );
  }

  function handleClearFilters() {
    setSearchTerm("");
    setStatusFilter("all");
    setSortOrder("default");
  }

  const normalizedSearchTerm = searchTerm.trim().toLocaleLowerCase("tr-TR");

  const filteredTasks = tasks.filter((task) => {
    const normalizedTitle = task.title.toLocaleLowerCase("tr-TR");
    const normalizedDescription = task.description.toLocaleLowerCase("tr-TR");

    const matchesSearch =
      normalizedTitle.includes(normalizedSearchTerm) ||
      normalizedDescription.includes(normalizedSearchTerm);

    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const sortedTasks = [...filteredTasks].sort((firstTask, secondTask) => {
    switch (sortOrder) {
      case "date-asc":
        return firstTask.dueDate.localeCompare(secondTask.dueDate);

      case "date-desc":
        return secondTask.dueDate.localeCompare(firstTask.dueDate);

      case "priority-desc":
        return (
          priorityOrder[secondTask.priority] - priorityOrder[firstTask.priority]
        );

      case "priority-asc":
        return (
          priorityOrder[firstTask.priority] - priorityOrder[secondTask.priority]
        );

      default:
        return 0;
    }
  });

  return (
    <div className="app-shell">
      <Header />

      <main className="container py-4">
        <section className="mb-4">
          <h1 className="h3 fw-bold mb-1">Staj Görev Takibi</h1>

          <p className="text-secondary mb-0">
            Staj sürecindeki görevlerini buradan yönetebilirsin.
          </p>
        </section>

        <StatisticsCards tasks={tasks} />

        <TaskForm onAddTask={handleAddTask} />

        <TaskFilters
          searchTerm={searchTerm}
          statusFilter={statusFilter}
          sortOrder={sortOrder}
          onSearchChange={setSearchTerm}
          onStatusChange={setStatusFilter}
          onSortChange={setSortOrder}
          onClearFilters={handleClearFilters}
        />

        <TaskList
          tasks={sortedTasks}
          hasAnyTasks={tasks.length > 0}
          onDeleteRequest={handleDeleteRequest}
          onUpdateStatus={handleUpdateTaskStatus}
        />
      </main>
      <ConfirmDeleteModal
        task={taskToDelete}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      <ToastNotification message={toastMessage} onClose={handleCloseToast} />
    </div>
  );
}

export default HomePage;
