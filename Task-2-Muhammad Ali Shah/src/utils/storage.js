const fs = require('fs').promises;
const path = require('path');

const DATA_PATH = path.join(__dirname, '..', 'data', 'tasks.json');

const readTasks = async () => {
  try {
    const data = await fs.readFile(DATA_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      await fs.writeFile(DATA_PATH, JSON.stringify([]));
      return [];
    }
    throw error;
  }
};

// Write to a temp file first, then atomically rename into place. This prevents
// a crash mid-write from leaving tasks.json truncated/corrupted.
const writeTasks = async (tasks) => {
  const tempPath = `${DATA_PATH}.${process.pid}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(tasks, null, 2));
  await fs.rename(tempPath, DATA_PATH);
};

module.exports = {
  readTasks,
  writeTasks
};
