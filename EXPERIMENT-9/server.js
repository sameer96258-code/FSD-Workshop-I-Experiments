import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import Student from './models/Student.js';

const app = express();
const port = Number(process.env.PORT || 3000);
const studentFields = ['rollNo', 'name', 'age', 'branch'];

app.use(express.json());

app.get('/', (request, response) => {
  response.status(200).type('text').send('Student API is running');
});

function asyncHandler(handler) {
  return (request, response, next) => {
    Promise.resolve(handler(request, response, next)).catch(next);
  };
}

function hasValidStudentBody(body) {
  return (
    body !== null &&
    typeof body === 'object' &&
    !Array.isArray(body) &&
    Object.keys(body).length > 0 &&
    Object.keys(body).every((field) => studentFields.includes(field))
  );
}

function isValidStudentId(id) {
  return mongoose.isObjectIdOrHexString(id);
}

app.get(
  '/students',
  asyncHandler(async (request, response) => {
    const students = await Student.find();
    response.status(200).json(students);
  }),
);

app.post(
  '/students',
  asyncHandler(async (request, response) => {
    if (!hasValidStudentBody(request.body)) {
      response.status(400).json({ message: 'Provide valid student fields.' });
      return;
    }

    const student = await Student.create(request.body);
    response.status(201).json(student);
  }),
);

app.put(
  '/students/:id',
  asyncHandler(async (request, response) => {
    if (!isValidStudentId(request.params.id)) {
      response.status(400).json({ message: 'Invalid student ID.' });
      return;
    }

    if (!hasValidStudentBody(request.body)) {
      response.status(400).json({ message: 'Provide valid student fields to update.' });
      return;
    }

    const student = await Student.findByIdAndUpdate(
      request.params.id,
      request.body,
      { new: true, runValidators: true },
    );

    if (!student) {
      response.status(404).json({ message: 'Student not found.' });
      return;
    }

    response.status(200).json(student);
  }),
);

app.delete(
  '/students/:id',
  asyncHandler(async (request, response) => {
    if (!isValidStudentId(request.params.id)) {
      response.status(400).json({ message: 'Invalid student ID.' });
      return;
    }

    const student = await Student.findByIdAndDelete(request.params.id);

    if (!student) {
      response.status(404).json({ message: 'Student not found.' });
      return;
    }

    response.status(200).json({ message: 'Student deleted' });
  }),
);

app.use((request, response) => {
  response.status(404).json({ message: 'Route not found.' });
});

app.use((error, request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof SyntaxError && 'body' in error) {
    response.status(400).json({ message: 'Request body must be valid JSON.' });
    return;
  }

  if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
    response.status(400).json({ message: error.message });
    return;
  }

  if (error.code === 11000) {
    response.status(409).json({ message: 'A student with that roll number already exists.' });
    return;
  }

  console.error('API request failed:', error);
  response.status(500).json({ message: 'Internal server error.' });
});

async function startServer() {
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535.');
  }

  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is required. Set it in the .env file.');
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected');

  app.listen(port, () => {
    console.log(`API running on port ${port}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start API:', error);
  process.exitCode = 1;
});
