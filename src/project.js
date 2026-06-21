function createProject(name) {
    const id = crypto.randomUUID();
    return { name, id };
  }
  
  export default createProject;