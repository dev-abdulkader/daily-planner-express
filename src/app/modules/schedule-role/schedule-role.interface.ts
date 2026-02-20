import { Types } from 'mongoose';

// Optional: if you want strongly typed subdocument
interface TimeSlot {
  start: string; // "09:00" or "09:00:00"
  end: string; // "17:30"
  // or use Date if you prefer full timestamps
  // timezone?: string;
}

interface IScheduleRole extends Document {
  frequency: 'ONCE' | 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'CUSTOM';

  // DAILY
  interval?: number; // every X days

  // WEEKLY
  daysOfWeek?: number[]; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday

  // MONTHLY
  daysOfMonth?: number[]; // 1–31

  // COMMON
  startDate: Date;
  endDate?: Date;

  // Optional time windows within the day
  slots?: Types.Array<TimeSlot>; // mongoose array helper type
}
