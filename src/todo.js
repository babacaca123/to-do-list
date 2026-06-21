

function createToDo(title, description, dueDate, priority, projectId){

    const id = crypto.randomUUID();
    


    return {title, description, dueDate, priority, id, projectId}
    
}


export default createToDo