import {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
} from '../models/task.model.js'

function parseId(rawID){
    const ID = Number(rawID);

    if (!Number.isInteger(ID) || ID <= 0){
        return null;
    }

    return ID;
}

export function listTasks(req, res){
    const search = typeof req.query.search === 'string' ? req.query.search : ''
    const tasks = getAllTasks(search);

    return res.status(200).json(tasks);
}

export function getTask(req, res){
    const id = parseId(req.params.id)

    if (id == null){
        return res.status(400).json({ message:'Invaild task ID, must be a integer'})
    }

    const task = getTaskById(id);

    if(!task){
        return res.status(404).json({message:'Task not found'})
    }

    return res.status(200).json(task);
}

export function addTask(req, res){
    const { title } = req.body ?? {};

    if (typeof title !== 'string' || title.trim() === ''){
        return res.status(400).json({message:'Task title is required and cant be empty'})
    }

    const task = createTask(title.trim());
    return res.status(201).json(task);
}

export function editTask(req, res){
    const id = parseId(req.params.id);

    if (id === null){
        return res.status(400).json({message:'Invaild task ID, must be integer'})
    }

    const { title, completed } = req.body ?? {};

    if (title == undefined && completed === undefined){
        return res.status(400).json({message:'Provide title or completed to update'})
    }

    const updates = {};

    if (title !== undefined){
    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ message: 'Task title must be a non-empty string' });
    }
    updates.title = title.trim();
  }

  if(completed !== undefined){
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ message: 'Completed must be a boolean' });
    }
    updates.completed = completed;
  }

  const updatedTask = updateTask(id, updates);
  if (!updatedTask) {
    return res.status(404).json({ message: 'Task not found' });
  }

  return res.status(200).json(updatedTask);
}

export function removeTask(req, res) {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ message: 'Invalid task id, must be integer' });
  }

  const deleted = deleteTask(id);
  if (!deleted) {
    return res.status(404).json({ message: 'Task not found' });
  }

  return res.status(204).send();

}