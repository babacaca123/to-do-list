import { getAllTodos, getAllProjects } from './state.js';


function saveToStorage() {
    const todos = getAllTodos();
    const projects = getAllProjects();
  
    localStorage.setItem('todos', JSON.stringify(todos));
    localStorage.setItem('projects', JSON.stringify(projects));
  }


  function loadFromStorage() {
    const todosString = localStorage.getItem('todos');
    const projectsString = localStorage.getItem('projects');


    const todos = todosString ? JSON.parse(todosString) : [];
    const projects = projectsString ? JSON.parse(projectsString) : [];

        return { todos, projects };
        
  }

  export { saveToStorage, loadFromStorage };