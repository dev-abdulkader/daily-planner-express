import { Schema, model } from 'mongoose';

const timeSlotSchema = new Schema({
  startTime: '09:00', // HH:mm
  endTime: '11:00', // HH:mm
});

const TimeSlot = model('TimeSlot', timeSlotSchema);

export default TimeSlot;
