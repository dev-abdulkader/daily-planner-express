import TimeSlot from './time-slot.model';

const createTimeSlot = async (payload: any): Promise<any> => {
  // Create time slot
  const timeSlot = await TimeSlot.create(payload);
  return timeSlot;
};

const updateTimeSlot = async (
  timeSlotId: string,
  payload: any
): Promise<any> => {
  const timeSlot = await TimeSlot.findByIdAndUpdate(timeSlotId, payload, {
    new: true,
  });
  if (!timeSlot) {
    throw new Error('Time slot not found');
  }

  return timeSlot;
};

const deleteTimeSlot = async (timeSlotId: string): Promise<void> => {
  const timeSlot = await TimeSlot.findByIdAndDelete(timeSlotId);
  if (!timeSlot) {
    throw new Error('Time slot not found');
  }
};

export const TimeSlotService = {
  createTimeSlot,
  updateTimeSlot,
  deleteTimeSlot,
};
