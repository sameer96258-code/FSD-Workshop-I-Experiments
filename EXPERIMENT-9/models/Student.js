import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    rollNo: { type: String, required: true, trim: true, unique: true },
    name: { type: String, required: true, trim: true },
    age: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: 'Age must be a whole number.',
      },
    },
    branch: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

export default mongoose.model('Student', studentSchema);
