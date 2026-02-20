import Reminder from './reminder.model';

const createReminder = async (payload: any): Promise<any> => {
  // Create reminder
  const reminder = await Reminder.create(payload);
  return reminder;
};

const updateReminder = async (
  reminderId: string,
  payload: any
): Promise<any> => {
  const reminder = await Reminder.findByIdAndUpdate(reminderId, payload, {
    new: true,
  });
  if (!reminder) {
    throw new Error('Reminder not found');
  }

  return reminder;
};

const deleteReminder = async (reminderId: string): Promise<void> => {
  const reminder = await Reminder.findByIdAndDelete(reminderId);
  if (!reminder) {
    throw new Error('Reminder not found');
  }
};

export const ReminderService = {
  createReminder,
  updateReminder,
  deleteReminder,
};
