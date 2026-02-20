import ScheduleRole from './schedule-role.model';

const createScheduleRole = async (
  name: string,
  permissions: string[]
): Promise<any> => {
  const scheduleRole = new ScheduleRole({
    name,
    permissions,
  });
  return scheduleRole.save();
};

const updateScheduleRole = async (
  id: string,
  updates: Partial<any>
): Promise<any | null> => {
  const scheduleRole = await ScheduleRole.findByIdAndUpdate(id, updates, {
    new: true,
  });
  return scheduleRole;
};

const deleteScheduleRole = async (id: string): Promise<void> => {
  await ScheduleRole.findByIdAndDelete(id);
};

export const ScheduleRoleService = {
  createScheduleRole,
  updateScheduleRole,
  deleteScheduleRole,
};
