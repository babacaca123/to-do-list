import { addProject, addTodo, deleteTodo, getAllProjects, getAllTodos, getTodosByProject, resetAll } from './state.js';
import { saveToStorage } from './storage.js';


const newToDo = document.getElementById("new-todo");
newToDo.addEventListener("click", () => {
    openAddTodoModal();
})

const newProject = document.getElementById("new-project");
newProject.addEventListener("click", () => {
    openAddProjectModal();
});


const newProjectTodo = document.getElementById("new-project-todo");
newProjectTodo.addEventListener("click", () => {
    const dropdown = document.querySelector("#projects-dropdown-menu select");
      const currentProjectId = dropdown.value;
    openAddProjectTodoModal(currentProjectId);
    });


    const resetButton = document.getElementById("reset-all");
    resetButton.addEventListener("click", () => {
      resetAll();
      saveToStorage();
      renderTodos();
      renderProjects();
    });





function renderTodos(){

    const todos = getAllTodos();
    const toDoList = document.getElementById("todo-list");
    toDoList.innerHTML = "";

    todos.forEach(todo => {
        const wrapper = document.createElement("div")

        
       const title = document.createElement("p")
       title.textContent = `${todo.title}`
       wrapper.appendChild(title)

       const description = document.createElement("p")
       description.textContent = `${todo.description}`
       wrapper.appendChild(description)

       const dueDate = document.createElement("p")
       dueDate.textContent = `Due by: ${todo.dueDate}`
       wrapper.appendChild(dueDate)

       const priority = document.createElement("p")
       priority.textContent = `Priority level: ${todo.priority}`
       wrapper.appendChild(priority)

       const deleteButton = document.createElement("button")
       deleteButton.textContent = "Delete"
       deleteButton.addEventListener('click', () => {
            deleteTodo(todo.id);
            saveToStorage();
            renderTodos();
        });
        wrapper.appendChild(deleteButton);

        toDoList.appendChild(wrapper)
      });


}


function openAddTodoModal(){


    const popup = document.createElement("div")

    const titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.placeholder = "Title";
    popup.appendChild(titleInput);

    const descriptionInput = document.createElement("input");
    descriptionInput.type = "text";
    descriptionInput.placeholder = "Description"
    popup.appendChild(descriptionInput);

    const dueDateInput = document.createElement("input");
    dueDateInput.type = "date";
    popup.appendChild(dueDateInput);

    const priorityInput = document.createElement("select");
    popup.appendChild(priorityInput);

    const lowPriority = document.createElement("option");
    priorityInput.appendChild(lowPriority);
    lowPriority.value = "low";
    lowPriority.textContent = "Low";

    const mediumPriority = document.createElement("option");
    priorityInput.appendChild(mediumPriority);
    mediumPriority.value = "medium";
    mediumPriority.textContent = "Medium";

    const highPriority = document.createElement("option");
    priorityInput.appendChild(highPriority);
    highPriority.value = "high";
    highPriority.textContent = "High";

    const sumbitButton = document.createElement("button");
    sumbitButton.textContent = "Submit"
    popup.appendChild(sumbitButton);

    sumbitButton.addEventListener("click", () => {

        const titleValue = titleInput.value;
        const descriptionValue = descriptionInput.value;
        const dueDateValue = dueDateInput.value;
        const priorityValue = priorityInput.value;

        
        addTodo(titleValue, descriptionValue, dueDateValue, priorityValue, null);
        saveToStorage();
        renderTodos();
        popupContainer.innerHTML = "";
    })

    const popupContainer = document.getElementById("popup-container")
    popupContainer.innerHTML = ""
    popupContainer.appendChild(popup);
    
}


function renderProjectTodos(projectId) {

    const projectTodos = getTodosByProject(projectId);
    const projectTodoList = document.getElementById("project-todo-list");
    projectTodoList.innerHTML = "";

    projectTodos.forEach(todo => {
        const wrapper = document.createElement("div")

        
       const title = document.createElement("p")
       title.textContent = `${todo.title}`
       wrapper.appendChild(title)

       const description = document.createElement("p")
       description.textContent = `${todo.description}`
       wrapper.appendChild(description)

       const dueDate = document.createElement("p")
       dueDate.textContent = `Due by: ${todo.dueDate}`
       wrapper.appendChild(dueDate)

       const priority = document.createElement("p")
       priority.textContent = `Priority level: ${todo.priority}`
       wrapper.appendChild(priority)

       const deleteButton = document.createElement("button")
       deleteButton.textContent = "Delete"
       deleteButton.addEventListener('click', () => {
            deleteTodo(todo.id);
            saveToStorage();
            renderProjectTodos(projectId);
        });
        wrapper.appendChild(deleteButton);

        projectTodoList.appendChild(wrapper)
      });

  }


function renderProjects(){
    const projects = getAllProjects();

    const currentProjectName = document.getElementById("current-project-name")
    const projectDropDown = document.getElementById("projects-dropdown-menu")
    const projectToDoList = document.getElementById("project-todo-list")

    projectDropDown.innerHTML = "";


    if (projects.length === 0){

        currentProjectName.textContent = "No Projects Created/Selected.";
        projectToDoList.innerHTML = "";

    } else {

        
        renderProjectTodos(projects[0].id);

        currentProjectName.textContent = `${projects[0].name}'s To Do List`;

        const dropdownSelector = document.createElement("select")
        projectDropDown.appendChild(dropdownSelector)

        dropdownSelector.addEventListener('change', () => {
            renderProjectTodos(dropdownSelector.value);
            const selectedProject = projects.find(project => project.id === dropdownSelector.value);
            currentProjectName.textContent = `${selectedProject.name}'s To Do List`;
          });

        projects.forEach(project => {
            const projectOption = document.createElement("option");
            dropdownSelector.appendChild(projectOption)
            projectOption.value = project.id;
            projectOption.textContent = project.name;
        })
    }


}

function openAddProjectModal(){



    const popup = document.createElement("div")

    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Project Name";
    popup.appendChild(nameInput);

    const sumbitButton = document.createElement("button");
    sumbitButton.textContent = "Submit"
    popup.appendChild(sumbitButton);

    sumbitButton.addEventListener("click", () => {

        const nameValue = nameInput.value;

        
        addProject(nameValue);
        saveToStorage();
        renderProjects();
        popupContainer.innerHTML = "";
    })

    const popupContainer = document.getElementById("popup-container")
    popupContainer.innerHTML = ""
    popupContainer.appendChild(popup);
}

function openAddProjectTodoModal(projectId){




    const popup = document.createElement("div")

    const titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.placeholder = "Title";
    popup.appendChild(titleInput);

    const descriptionInput = document.createElement("input");
    descriptionInput.type = "text";
    descriptionInput.placeholder = "Description"
    popup.appendChild(descriptionInput);

    const dueDateInput = document.createElement("input");
    dueDateInput.type = "date";
    popup.appendChild(dueDateInput);

    const priorityInput = document.createElement("select");
    popup.appendChild(priorityInput);

    const lowPriority = document.createElement("option");
    priorityInput.appendChild(lowPriority);
    lowPriority.value = "low";
    lowPriority.textContent = "Low";

    const mediumPriority = document.createElement("option");
    priorityInput.appendChild(mediumPriority);
    mediumPriority.value = "medium";
    mediumPriority.textContent = "Medium";

    const highPriority = document.createElement("option");
    priorityInput.appendChild(highPriority);
    highPriority.value = "high";
    highPriority.textContent = "High";

    const sumbitButton = document.createElement("button");
    sumbitButton.textContent = "Submit"
    popup.appendChild(sumbitButton);

    sumbitButton.addEventListener("click", () => {

        const titleValue = titleInput.value;
        const descriptionValue = descriptionInput.value;
        const dueDateValue = dueDateInput.value;
        const priorityValue = priorityInput.value;

        
        addTodo(titleValue, descriptionValue, dueDateValue, priorityValue, projectId);
        saveToStorage();
        renderProjectTodos(projectId);
        popupContainer.innerHTML = "";
    })

    const popupContainer = document.getElementById("popup-container")
    popupContainer.innerHTML = ""
    popupContainer.appendChild(popup);
    
}

export {renderTodos, renderProjects, renderProjectTodos}