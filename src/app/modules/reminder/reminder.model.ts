import { Schema, model } from 'mongoose';

const reminderSchema = new Schema({
  taskId: { type: Schema.Types.ObjectId, ref: 'Task', required: true },
  schedule: {
    type: Schema.Types.ObjectId,
    ref: 'ScheduleRole',
    required: true,
  },
});

const Reminder = model('Reminder', reminderSchema);

export default Reminder;
