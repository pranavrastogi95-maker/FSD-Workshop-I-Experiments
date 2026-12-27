const fs = require("node:fs/promises");
const path = require("node:path");

const TARGET_FILE = path.join(__dirname, "notes.txt");

/**
 * Creates a file with initial content.
 */
async function createNoteFile(filePath, initialText) {
  await fs.writeFile(filePath, initialText, "utf8");
  console.log("File created.");
}

/**
 * Reads and prints the contents of a UTF-8 file with a heading label.
 */
async function displayFileContent(filePath, heading) {
  const data = await fs.readFile(filePath, "utf8");
  console.log(heading);
  console.log(data.trimEnd());
}

/**
 * Appends additional text to an existing file.
 */
async function appendNoteLine(filePath, extraText) {
  await fs.appendFile(filePath, extraText, "utf8");
}

/**
 * Deletes the file and confirms it no longer exists on disk.
 */
async function removeAndVerifyFile(filePath) {
  await fs.unlink(filePath);
  console.log("\nFile deleted.");

  try {
    await fs.access(filePath);
    console.log("Verification: notes.txt still exists.");
  } catch {
    console.log("Verification: notes.txt is no longer present after completion.");
  }
}

async function executeFileCrud() {
  try {
    await createNoteFile(TARGET_FILE, "FSD Workshop-I\n");
    await displayFileContent(TARGET_FILE, "Original content:");

    await appendNoteLine(TARGET_FILE, "Learning Node.js file system module.\n");
    await displayFileContent(TARGET_FILE, "\nUpdated content:");

    await removeAndVerifyFile(TARGET_FILE);
  } catch (err) {
    console.error("File CRUD operation failed:", err.message);
    process.exitCode = 1;
  }
}

executeFileCrud();
