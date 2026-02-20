import Task from './task.model';

const createTask = async (payload: any): Promise<any> => {
  // Create task
  const task = await Task.create(payload);
  return task;
};

const updateTask = async (taskId: string, payload: any): Promise<any> => {
  const task = await Task.findByIdAndUpdate(taskId, payload, { new: true });
  if (!task) {
    throw new Error('Task not found');
  }

  return task;
};

const deleteTask = async (taskId: string): Promise<void> => {
  const task = await Task.findByIdAndDelete(taskId);
  if (!task) {
    throw new Error('Task not found');
  }
};

export const TaskService = {
  createTask,
  updateTask,
  deleteTask,
};
