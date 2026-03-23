import { Injectable } from '@angular/core';
import { Task } from './task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks: Task[] = [
    { id: 1, title: 'Task 1', description: 'Desc 1', dueDate: '2026-03-30', status: 'Pending', priority: 'Low' },
    { id: 2, title: 'Task 2', description: 'Desc 2', dueDate: '2026-04-05', status: 'In Progress', priority: 'Medium' },
    { id: 3, title: 'Task 3', description: 'Desc 3', dueDate: '2026-04-10', status: 'Completed', priority: 'High' },
  ];

  private nextId = 4;

  getAllTasks(): Task[] {
    return this.tasks;
  }

  getTaskById(id: number): Task {
    const task = this.tasks.find(t => t.id === id);
    if (!task) throw new Error('Task not found');
    return task;
  }

  addTask(task: Omit<Task, 'id'>): void {
    const newTask: Task = { ...task, id: this.nextId++ };
    this.tasks.push(newTask);
  }

  updateTask(updatedTask: Task): void {
    const index = this.tasks.findIndex(t => t.id === updatedTask.id);
    if (index === -1) throw new Error('Task not found');
    this.tasks[index] = updatedTask;
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  toggleStatus(id: number): void {
    const task = this.tasks.find(t => t.id === id);
    if (!task) throw new Error('Task not found');
    task.status = task.status === 'Completed' ? 'Pending' : 'Completed';
  }
}