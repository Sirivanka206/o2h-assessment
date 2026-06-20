import { describe, expect, it } from 'vitest';
import Task from '../models/Task.js';

describe('Task model schema', () => {
  it('defines required fields', () => {
    const task = new Task({ title: 'Title', description: 'A description with more than 20 chars', status: 'Pending' });
    expect(task.title).toBe('Title');
    expect(task.description).toContain('description');
    expect(task.status).toBe('Pending');
  });
});
