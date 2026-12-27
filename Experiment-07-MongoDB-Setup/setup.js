const targetDb = db.getSiblingDB("studentDB");
const COLLECTION_NAME = "students";

// Create the students collection if it does not already exist
if (!targetDb.getCollectionNames().includes(COLLECTION_NAME)) {
  const created = targetDb.createCollection(COLLECTION_NAME);
  print("Collection creation status:");
  printjson(created);
}

// Insert an initial student record so studentDB persists on disk
const seedRollNo = "ELCE001";
if (!targetDb.students.findOne({ rollNo: seedRollNo })) {
  const inserted = targetDb.students.insertOne({
    rollNo: seedRollNo,
    name: "Pranav Rastogi",
    age: 20,
    branch: "ELCE"
  });
  print("Inserted initial student:");
  printjson(inserted);
}

print("Available databases:");
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((item) => item.name));

print("Collections inside studentDB:");
printjson(targetDb.getCollectionNames());

print("Current documents in studentDB.students:");
printjson(targetDb.students.find().toArray());
