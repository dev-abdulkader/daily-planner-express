import { Schema, model } from 'mongoose';

const ScheduleRoleSchema = new Schema(
  {
    frequency: {
      type: String,
      enum: ['ONCE', 'DAILY', 'WEEKLY', 'MONTHLY', 'CUSTOM'],
      required: true,
      default: 'ONCE',
    },

    // ── Conditional / mutually dependent fields ──
    interval: {
      type: Number,
      min: 1,
      required: false,
    },

    daysOfWeek: {
      type: [Number],
      min: 0,
      max: 6,
      required: false,
    },

    daysOfMonth: {
      type: [Number],
      min: 1,
      max: 31,
      required: false,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      required: false,
    },

    slots: [
      {
        start: {
          type: String,
          // match: /^([0-1]?[0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$/,
          required: true,
        },
        end: {
          type: String,
          // match: /^([0-1]?[0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$/,
          required: true,
        },
        // timezone?: String,   // optional future extension
      },
    ],
  },
  {
    timestamps: true, // optional but usually helpful
  }
);

// Optional: Add indexes (very useful for date-range queries)
ScheduleRoleSchema.index({ startDate: 1, endDate: 1 });
ScheduleRoleSchema.index({ frequency: 1 });

const ScheduleRole = model('ScheduleRole', ScheduleRoleSchema);

export default ScheduleRole;
