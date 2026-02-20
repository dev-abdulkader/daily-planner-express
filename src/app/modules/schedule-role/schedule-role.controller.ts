import { Request, Response } from 'express';
import catchAsync from '../../../shared/catchAsync';
import { ScheduleRoleService } from './schedule-role.service';
import httpStatus from 'http-status';
import sendResponse from '../../../shared/sendResponse';

const createScheduleRole = catchAsync(async (req: Request, res: Response) => {
  const { name, permissions } = req.body;
  const result = await ScheduleRoleService.createScheduleRole(
    name,
    permissions
  );
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Schedule role created successfully',
    data: result,
  });
});

const updateScheduleRole = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const updates = req.body;
  const result = await ScheduleRoleService.updateScheduleRole(id, updates);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Schedule role updated successfully',
    data: result,
  });
});

const deleteScheduleRole = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  await ScheduleRoleService.deleteScheduleRole(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Schedule role deleted successfully',
  });
});

const ScheduleRoleController = {
  createScheduleRole,
  updateScheduleRole,
  deleteScheduleRole,
};

export default ScheduleRoleController;
