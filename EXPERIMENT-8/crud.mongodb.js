const studentDb = db.getSiblingDB('studentDB');
const studentsCollection = studentDb.students;

const students = [
  { rollNo: 'ECE801', name: 'Aarav', age: 19, branch: 'ECE' },
  { rollNo: 'ECE802', name: 'Diya', age: 21, branch: 'ECE' },
  { rollNo: 'ECE803', name: 'Kabir', age: 22, branch: 'IT' },
  { rollNo: 'ECE804', name: 'Anaya', age: 20, branch: 'ECE' },
  { rollNo: 'ECE805', name: 'Rohan', age: 23, branch: 'IT' },
];

const existingCount = studentsCollection.countDocuments({
  rollNo: { $in: students.map((student) => student.rollNo) },
});

if (existingCount > 0) {
  throw new Error(
    'Experiment 8 sample roll numbers already exist. Inspect the records before running this experiment again.',
  );
}

print('After insertMany():');
printjson(studentsCollection.insertMany(students));

print('Students older than 20:');
printjson(studentsCollection.find({ age: { $gt: 20 } }).toArray());

print('After updateOne():');
printjson(
  studentsCollection.updateOne(
    { rollNo: 'ECE802' },
    { $set: { age: 22 } },
  ),
);

print('Updated document:');
printjson(studentsCollection.findOne({ rollNo: 'ECE802' }));

print('After deleteOne():');
printjson(studentsCollection.deleteOne({ rollNo: 'ECE801' }));

const remainingStudents = studentsCollection.find({
  rollNo: { $in: students.map((student) => student.rollNo) },
}).toArray();

print(`Final experiment records: ${remainingStudents.length}`);
printjson(remainingStudents);
