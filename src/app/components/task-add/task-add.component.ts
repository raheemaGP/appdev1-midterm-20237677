import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../../task.service';
import { Task, TaskPriority, TaskStatus } from '../../task.model';

@Component({
  selector: 'app-task-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-add.component.html',
  styleUrls: ['./task-add.component.css']
})
export class TaskAddComponent {
  task: Task = { id: 0, title: '', description: '', dueDate: '', status: 'Pending', priority: 'Low' };
  statuses: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];
  priorities: TaskPriority[] = ['Low', 'Medium', 'High'];

  constructor(private taskService: TaskService, private router: Router) {}

  addTask() {
    if (!this.task.title || !this.task.dueDate) {
      alert('Title and Due Date are required!');
      return;
    }
    this.taskService.addTask(this.task);
    this.router.navigate(['/']);
    alert('Task added successfully!');
  }
}