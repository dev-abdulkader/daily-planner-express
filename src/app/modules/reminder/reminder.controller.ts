import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchAsync';
import { ReminderService } from './reminder.service';
import httpStatus from 'http-status';
import sendResponse from '../../../shared/sendResponse';

const createReminder = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await ReminderService.createReminder(payload);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Reminder created successfully',
    data: result,
  });
});

const updateReminder = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = req.body;
  const result = await ReminderService.updateReminder(id, payload);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Reminder updated successfully',
    data: result,
  });
});

const deleteReminder = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  await ReminderService.deleteReminder(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Reminder deleted successfully',
  });
});

const ReminderController = {
  createReminder,
  updateReminder,
  deleteReminder,
};

export default ReminderController;
