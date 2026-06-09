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

const writeTasks = async (tasks) => {
  await fs.writeFile(DATA_PATH, JSON.stringify(tasks, null, 2));
};

module.exports = {
  readTasks,
  writeTasks
};
