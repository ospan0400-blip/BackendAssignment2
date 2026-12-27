import { Router } from 'express';
import {
  listTasks,
  getTask,
  addTask,
  editTask,
  removeTask,
} from '../controllers/tasks.controller.js';

const router = Router();

router.get('/', listTasks);
router.get('/:id', getTask);
router.post('/', addTask);
router.patch('/:id', editTask);
router.delete('/:id', removeTask);

export default router;