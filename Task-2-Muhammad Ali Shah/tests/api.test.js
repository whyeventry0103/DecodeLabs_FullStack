const request = require('supertest');
const fs = require('fs').promises;
const path = require('path');
const app = require('../src/app');

const DATA_PATH = path.join(__dirname, '..', 'src', 'data', 'tasks.json');

describe('Tasks API', () => {
  // Clear tasks before each test
  beforeEach(async () => {
    await fs.writeFile(DATA_PATH, JSON.stringify([]));
  });

  // Cleanup after all tests
  afterAll(async () => {
    await fs.writeFile(DATA_PATH, JSON.stringify([]));
  });

  describe('POST /api/tasks', () => {
    it('should create a new task', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({
          title: 'Test Task',
          description: 'Test Description'
        });
      
      expect(res.statusCode).toEqual(201);
      expect(res.body).toHaveProperty('id');
      expect(res.body.title).toEqual('Test Task');
    });

    it('should fail if title is missing', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({
          description: 'Test Description'
        });
      
      expect(res.statusCode).toEqual(400);
      expect(res.body).toHaveProperty('error');
    });

    it('should fail if title is too short', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({
          title: 'Ab'
        });
      
      expect(res.statusCode).toEqual(400);
    });
  });

  describe('GET /api/tasks', () => {
    it('should get all tasks', async () => {
      // Create a task first
      await request(app)
        .post('/api/tasks')
        .send({ title: 'Task 1' });

      const res = await request(app).get('/api/tasks');
      expect(res.statusCode).toEqual(200);
      expect(Array.isArray(res.body)).toBeTruthy();
      expect(res.body.length).toEqual(1);
    });
  });

  describe('GET /api/tasks/:id', () => {
    it('should get a task by id', async () => {
      const createRes = await request(app)
        .post('/api/tasks')
        .send({ title: 'Task to find' });
      
      const id = createRes.body.id;

      const res = await request(app).get(`/api/tasks/${id}`);
      expect(res.statusCode).toEqual(200);
      expect(res.body.title).toEqual('Task to find');
    });

    it('should return 404 for invalid id', async () => {
      const res = await request(app).get('/api/tasks/non-existent-id');
      expect(res.statusCode).toEqual(404);
    });
  });

  describe('PUT /api/tasks/:id', () => {
    it('should update a task', async () => {
      const createRes = await request(app)
        .post('/api/tasks')
        .send({ title: 'Original Title' });
      
      const id = createRes.body.id;

      const res = await request(app)
        .put(`/api/tasks/${id}`)
        .send({
          title: 'Updated Title',
          completed: true
        });
      
      expect(res.statusCode).toEqual(200);
      expect(res.body.title).toEqual('Updated Title');
      expect(res.body.completed).toEqual(true);
    });
  });

  describe('PATCH /api/tasks/:id/toggle', () => {
    it('should toggle task status', async () => {
      const createRes = await request(app)
        .post('/api/tasks')
        .send({ title: 'Toggle Task' });
      
      const id = createRes.body.id;
      expect(createRes.body.completed).toEqual(false);

      const res = await request(app).patch(`/api/tasks/${id}/toggle`);
      expect(res.statusCode).toEqual(200);
      expect(res.body.completed).toEqual(true);

      const res2 = await request(app).patch(`/api/tasks/${id}/toggle`);
      expect(res2.body.completed).toEqual(false);
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('should delete a task', async () => {
      const createRes = await request(app)
        .post('/api/tasks')
        .send({ title: 'Task to delete' });

      const id = createRes.body.id;

      const res = await request(app).delete(`/api/tasks/${id}`);
      expect(res.statusCode).toEqual(200);

      const checkRes = await request(app).get(`/api/tasks/${id}`);
      expect(checkRes.statusCode).toEqual(404);
    });

    it('should return 404 when deleting a non-existent task', async () => {
      const res = await request(app).delete('/api/tasks/non-existent-id');
      expect(res.statusCode).toEqual(404);
    });
  });

  describe('Validation rules', () => {
    it('should reject a title longer than 100 characters', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({ title: 'a'.repeat(101) });

      expect(res.statusCode).toEqual(400);
    });

    it('should reject a description longer than 500 characters', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({ title: 'Valid title', description: 'a'.repeat(501) });

      expect(res.statusCode).toEqual(400);
    });

    it('should reject a non-string description', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({ title: 'Valid title', description: 12345 });

      expect(res.statusCode).toEqual(400);
    });

    it('should reject a non-boolean completed flag', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({ title: 'Valid title', completed: 'yes' });

      expect(res.statusCode).toEqual(400);
    });

    it('should trim whitespace from the stored title', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .send({ title: '   Padded Title   ' });

      expect(res.statusCode).toEqual(201);
      expect(res.body.title).toEqual('Padded Title');
    });
  });

  describe('Error handling', () => {
    it('should return a consistent error shape for all errors', async () => {
      const res = await request(app).get('/api/tasks/non-existent-id');
      expect(res.statusCode).toEqual(404);
      expect(res.body).toHaveProperty('error');
      expect(res.body.error).toHaveProperty('status', 404);
      expect(res.body.error).toHaveProperty('message');
    });

    it('should use the same error shape for validation errors', async () => {
      const res = await request(app).post('/api/tasks').send({});
      expect(res.statusCode).toEqual(400);
      expect(res.body.error).toHaveProperty('status', 400);
      expect(res.body.error).toHaveProperty('message');
    });

    it('should return 404 for an unknown route', async () => {
      const res = await request(app).get('/api/unknown');
      expect(res.statusCode).toEqual(404);
      expect(res.body.error).toHaveProperty('status', 404);
    });

    it('should return 400 for a malformed JSON body', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Content-Type', 'application/json')
        .send('{ "title": ');

      expect(res.statusCode).toEqual(400);
      expect(res.body.error).toHaveProperty('message', 'Invalid JSON payload');
    });

    it('should return 404 when toggling a non-existent task', async () => {
      const res = await request(app).patch('/api/tasks/non-existent-id/toggle');
      expect(res.statusCode).toEqual(404);
    });

    it('should return 404 when updating a non-existent task', async () => {
      const res = await request(app)
        .put('/api/tasks/non-existent-id')
        .send({ title: 'Updated title' });
      expect(res.statusCode).toEqual(404);
    });
  });

  describe('GET /health', () => {
    it('should report ok', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toEqual(200);
      expect(res.body.status).toEqual('ok');
    });
  });
});
