import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchAsync';
import { TaskService } from './task.service';
import httpStatus from 'http-status';
import sendResponse from '../../../shared/sendResponse';

const createTask = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await TaskService.createTask(payload);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Task created successfully',
    data: result,
  });
});

const updateTask = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = req.body;
  const result = await TaskService.updateTask(id, payload);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Task updated successfully',
    data: result,
  });
});

const deleteTask = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  await TaskService.deleteTask(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Task deleted successfully',
  });
});

const TaskController = {
  createTask,
  updateTask,
  deleteTask,
};

export default TaskController;
