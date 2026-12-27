
// 1. Define the structure of a user task
interface Task {
  task_id: string;
  description: string;
}

// 2. Define the structure of the response
interface TaskResponse {
  status: "success" | "error";
  message: string;
  task_status?: TaskStatus;
  task?: Task;
}

// 3. Store received task IDs
const receivedTaskIds = new Set<string>();

// Store the current status of each task
type TaskStatus = "received" | "processing" | "completed";

const taskStatusRegistry = new Map<string, TaskStatus>();

// 4. Process and validate the task
function processTask(task: Task): TaskResponse {

  // Step 1: Validate task details
  if (!task.task_id || !task.description.trim()) {
    return {
      status: "error",
      message: "Task ID and description are required."
    };
  }

  // Step 2: Check for duplicate task ID
  if (receivedTaskIds.has(task.task_id)) {
    return {
      status: "error",
      message: "Task ID already exists."
    };
  }

  // Step 3: Store the task ID and initial status
  receivedTaskIds.add(task.task_id);
  taskStatusRegistry.set(task.task_id, "received");

  // Step 4: Return successful response
  return {
    status: "success",
    message: "Task received successfully.",
    task_status: "received",
    task: task
  };
}

// 5. Create sample tasks
const sampleTask: Task = {
  task_id: "TASK-001",
  description: "Create a login page"
};

const testTask: Task = {
  task_id: "TASK-002",
  description: "Create a signup page"
};

// 6. Update task status
function updateTaskStatus(
  task: Task,
  status: TaskStatus
): TaskResponse {

  // Check whether task exists
  if (!taskStatusRegistry.has(task.task_id)) {
    return {
      status: "error",
      message: "Task not found."
    };
  }

  // Get current task status
  const currentStatus = taskStatusRegistry.get(task.task_id);

  // Validate status transition
  if (
    (currentStatus === "received" && status !== "processing") ||
    (currentStatus === "processing" && status !== "completed") ||
    (currentStatus === "completed")
  ) {
    return {
      status: "error",
      message: "Invalid task status transition."
    };
  }

  // Update task status in registry
  taskStatusRegistry.set(task.task_id, status);

  return {
    status: "success",
    message: "Task status updated successfully.",
    task_status: status,
    task: task
  };
}

// 7. Get current task status
function getTaskStatus(taskId: string): TaskResponse {

  // Check whether task exists
  if (!taskStatusRegistry.has(taskId)) {
    return {
      status: "error",
      message: "Task not found."
    };
  }

  const currentStatus = taskStatusRegistry.get(taskId);

  return {
    status: "success",
    message: "Task status retrieved successfully.",
    task_status: currentStatus as TaskStatus
  };
}

// 8. Test the harness
const result1 = processTask(sampleTask);

console.log("Task Received:");
console.log(JSON.stringify(result1, null, 2));

// Move TASK-001 to processing
const result2 = updateTaskStatus(sampleTask, "processing");

console.log("Task Processing:");
console.log(JSON.stringify(result2, null, 2));

// Move TASK-001 to completed
const result3 = updateTaskStatus(sampleTask, "completed");

console.log("Task Completed:");
console.log(JSON.stringify(result3, null, 2));

// Test invalid status transition
const result4 = processTask(testTask);

console.log("Second Task Received:");
console.log(JSON.stringify(result4, null, 2));

const result5 = updateTaskStatus(testTask, "completed");

console.log("Invalid Status Transition:");
console.log(JSON.stringify(result5, null, 2));

// Check current task status
const result6 = getTaskStatus("TASK-001");

console.log("Current Task Status:");
console.log(JSON.stringify(result6, null, 2));

// Test unknown task ID
const result7 = getTaskStatus("TASK-999");

console.log("Unknown Task Status:");
console.log(JSON.stringify(result7, null, 2));
// Test duplicate task ID
const result8 = processTask({
  task_id: "TASK-001",
  description: "Create another login page"
});

console.log("Duplicate Task ID:");
console.log(JSON.stringify(result8, null, 2));
// Test empty task ID
const result9 = processTask({
  task_id: "",
  description: "Create a dashboard"
});

console.log("Empty Task ID:");
console.log(JSON.stringify(result9, null, 2));

// Test empty task description
const result10 = processTask({
  task_id: "TASK-003",
  description: "   "
});

console.log("Empty Task Description:");
console.log(JSON.stringify(result10, null, 2));