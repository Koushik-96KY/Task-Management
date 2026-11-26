import { tasks } from "../tasks.js";

export function createTask( title, description, status = "pending"){

    let newTask = {
        id: tasks.length+1, 
        title,
        description,
        status
    }

    tasks.push(newTask);
    return newTask;
}

export function getAllTasks(){
    return [...tasks];
}

export function getById(id){
   return tasks.find(task => task.id == id);

}

export function getTasksByStatus(status = "pending"){

    return tasks.filter(task => task.status === status);
}

export function updateTask(id, changes){
    const index = tasks.findIndex(task => task.id == id);
    if(index === -1) return null;

    tasks[index] = {...tasks[index], ...changes, id};

    return tasks[index];
}

export function deleteTask(id){
    const index = tasks.findIndex(task => task.id == id);
    if(index === -1) return null;

    tasks.splice(index, 1);
    return [...tasks];
}

export function changeStatusToComplete(id, status = "completed"){
    const index = tasks.findIndex(task => task.id == id);
    if(index === -1) return null;

    tasks[index] = {...tasks, status, id};
    return tasks[index];
}