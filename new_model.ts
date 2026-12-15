
export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

// Add a new task
export function addTask(tasks: Task[], title: string): Task[] {
  const trimmedTitle = title.trim();

  if (!trimmedTitle) {
    throw new Error("Task title cannot be empty.");
  }

  const newId =
    tasks.length > 0
      ? Math.max(...tasks.map(task => task.id)) + 1
      : 1;

  const newTask: Task = {
    id: newId,
    title: trimmedTitle,
    status: "todo"
  };

  return [...tasks, newTask];
}

// Update task status
export function updateTaskStatus(
  tasks: Task[],
  id: number,
  status: TaskStatus
): Task[] {
  return tasks.map(task =>
    task.id === id
      ? { ...task, status }
      : task
  );
}

// Mark task as completed
export function completeTask(tasks: Task[], id: number): Task[] {
  return updateTaskStatus(tasks, id, "done");
}

// Filter tasks by status
export function filterByStatus(
  tasks: Task[],
  status: TaskStatus
): Task[] {
  return tasks.filter(task => task.status === status);
}

// Delete a task
export function deleteTask(tasks: Task[], id: number): Task[] {
  return tasks.filter(task => task.id !== id);
}

// Edit task title
export function editTask(
  tasks: Task[],
  id: number,
  newTitle: string
): Task[] {
  const trimmedTitle = newTitle.trim();

  if (!trimmedTitle) {
    throw new Error("Task title cannot be empty.");
  }

  return tasks.map(task =>
    task.id === id
      ? { ...task, title: trimmedTitle }
      : task
  );
}

// Get all tasks
export function getAllTasks(tasks: Task[]): Task[] {
  return [...tasks];
}

// Get task statistics
export function getTaskStats(tasks: Task[]) {
  return {
    total: tasks.length,
    todo: tasks.filter(task => task.status === "todo").length,
    inProgress: tasks.filter(task => task.status === "in-progress").length,
    done: tasks.filter(task => task.status === "done").length
  };
}
