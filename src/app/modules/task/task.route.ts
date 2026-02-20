import express from 'express';
import TaskController from './task.controller';

const router = express.Router();

router.post('/create', TaskController.createTask);
router.put('/:id', TaskController.updateTask);
router.delete('/:id', TaskController.deleteTask);

export const TaskRoute = router;
