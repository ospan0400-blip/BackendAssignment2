const tasks = [
  { id: 1, title: 'Set up Express server', completed: true },
  { id: 2, title: 'Connect Frontend to API', completed: false },
  { id: 3, title: 'Test CRUD operations', completed: false },
];

let nextId = 4;

export function getAllTasks(search = ''){
  const query = search.trim().toLowerCase();
  if (!query) {
    return tasks;
  }

  return tasks.filter((task) => task.title.toLowerCase().includes(query));
}

export function getTaskById(id){
  return tasks.find((task) => task.id === id) ?? null;
}

export function createTask(title){
  const newTask = {
    id: nextId++,
    title,
    completed: false,
  };
  
  tasks.push(newTask);

  return newTask;
}

export function updateTask(id, updates){
  const task = getTaskById(id);
  if (!task) {
    return null;
  }

  if (updates.title !== undefined){
    task.title = updates.title;
  }
  if (updates.completed !== undefined){
    task.completed = updates.completed;
  }

  return task;
}

export function deleteTask(id){
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    return false;
  }

  tasks.splice(index, 1);
  return true;
}