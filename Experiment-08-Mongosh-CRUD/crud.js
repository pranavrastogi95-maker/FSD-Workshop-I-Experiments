const targetDb = db.getSiblingDB("studentDB");
const studentsCol = targetDb.students;

const sampleStudents = [
  { rollNo: "ELCE101", name: "Aniket Verma", age: 19, branch: "ELCE" },
  { rollNo: "ELCE102", name: "Sneha Gupta", age: 21, branch: "ELCE" },
  { rollNo: "CSE103", name: "Siddharth Rao", age: 22, branch: "CSE" },
  { rollNo: "IT104", name: "Neha Tiwari", age: 20, branch: "IT" },
  { rollNo: "ELCE105", name: "Vivaan Singh", age: 23, branch: "ELCE" }
];

// Clean up any prior test run records with the same roll numbers
studentsCol.deleteMany({
  rollNo: { $in: sampleStudents.map((s) => s.rollNo) }
});

// 1. Insert 5 student documents
const bulkInsert = studentsCol.insertMany(sampleStudents);
print("1. Inserted five student documents:");
printjson(bulkInsert);

// 2. Display all records
print("2. All student records:");
printjson(studentsCol.find().toArray());

// 3. Query students older than 20
print("3. Students with age > 20:");
printjson(studentsCol.find({ age: { $gt: 20 } }).toArray());

// 4. Update a student's age using $set
const updateRes = studentsCol.updateOne(
  { rollNo: "ELCE102" },
  { $set: { age: 22 } }
);
print("4. Updated ELCE102 age using $set:");
printjson(updateRes);
printjson(studentsCol.findOne({ rollNo: "ELCE102" }));

// 5. Delete one student document
const deleteRes = studentsCol.deleteOne({ rollNo: "IT104" });
print("5. Deleted IT104:");
printjson(deleteRes);

print("6. Remaining records in studentDB.students:");
printjson(studentsCol.find().toArray());
