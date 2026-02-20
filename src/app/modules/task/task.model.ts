import { Schema, model } from 'mongoose';

const taskSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  priority: {
    type: String,
    enum: ['LOW', 'MEDIUM', 'HIGH'],
    default: 'MEDIUM',
  },
  status: {
    type: String,
    enum: ['PENDING', 'DONE', 'CANCELLED'],
    default: 'PENDING',
  },
  createdAt: { type: Date, default: Date.now },
});

const Task = model('Task', taskSchema);

export default Task;
