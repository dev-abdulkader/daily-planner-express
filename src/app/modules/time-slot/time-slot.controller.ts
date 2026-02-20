import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchAsync';
import { TimeSlotService } from './time-slot.service';
import httpStatus from 'http-status';
import sendResponse from '../../../shared/sendResponse';

const createTimeSlot = catchAsync(async (req: Request, res: Response) => {
  const payload = req.body;
  const result = await TimeSlotService.createTimeSlot(payload);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Time slot created successfully',
    data: result,
  });
});

const updateTimeSlot = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = req.body;
  const result = await TimeSlotService.updateTimeSlot(id, payload);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Time slot updated successfully',
    data: result,
  });
});

const deleteTimeSlot = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  await TimeSlotService.deleteTimeSlot(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Time slot deleted successfully',
  });
});

const TimeSlotController = {
  createTimeSlot,
  updateTimeSlot,
  deleteTimeSlot,
};

export default TimeSlotController;
