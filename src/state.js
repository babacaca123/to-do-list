import createProject from "./project.js"
import createToDo from "./todo.js"

let todos = [];
let projects = [];
  
  function getAllTodos() {
    return todos;
  }
  
  function getTodosByProject(projectId) {
    return todos.filter(todo => todo.projectId === projectId);
  }
  
  function getUnassignedTodos() {
    return todos.filter(todo => todo.projectId === null);
  }
  
  function getAllProjects() {
    return projects;
  }

  function deleteTodo(todoId){
    todos = todos.filter(todo => todo.id !== todoId);
  }

  function deleteProject(projectId){
    todos = todos.filter(todo => todo.projectId !== projectId);
    projects = projects.filter(project => project.id !== projectId)
  }

  function addProject(name){
    projects.push(createProject(name))
  }

  function addTodo(title, description, dueDate, priority, projectId){
    todos.push(createToDo(title, description, dueDate, priority, projectId))
  }

  function loadState(loadedTodos, loadedProjects){
    todos = loadedTodos
    projects = loadedProjects
  }

  function resetAll(){
    todos = [];
    projects = [];
  }

  export {getAllTodos, getTodosByProject, getUnassignedTodos, getAllProjects, deleteTodo, deleteProject, addProject, addTodo, loadState, resetAll};