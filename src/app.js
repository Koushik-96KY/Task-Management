import * as services from "./utility-functions/Task-management-service.js";




console.log("Create a New Task\n");
console.log(services.createTask("Typescript", "Learning type safety"));

console.log("\n\n All Tasks")
console.log(services.getAllTasks());

console.log("\n\n Get Task by ID")
console.log(services.getById(2));

console.log("\n\n Filter by Status");
console.log(services.getTasksByStatus("Compeleted"));

console.log("\n\n Updating task by ID");
let changes = {
    title : "Python"
}
console.log(services.updateTask(2, changes));

console.log("\n\n Delete task");
console.log(services.deleteTask(2));

console.log("\n\n Change status");
console.log(services.changeStatus(1, "Completed"));

