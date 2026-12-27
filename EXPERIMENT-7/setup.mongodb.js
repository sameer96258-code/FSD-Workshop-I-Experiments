const studentDb = db.getSiblingDB('studentDB');

if (!studentDb.getCollectionNames().includes('students')) {
  print('Created collection: students');
  printjson(studentDb.createCollection('students'));
} else {
  print('Collection already exists: students');
}

const sampleStudent = {
  rollNo: 'ECE001',
  name: 'Aarav Sharma',
  age: 20,
  branch: 'ECE',
};

const existingStudent = studentDb.students.findOne({
  rollNo: sampleStudent.rollNo,
});

if (existingStudent) {
  print(`Sample student already exists: ${sampleStudent.rollNo}`);
} else {
  print('Inserted sample student:');
  printjson(studentDb.students.insertOne(sampleStudent));
}

print('Documents in studentDB.students:');
printjson(studentDb.students.find().toArray());
