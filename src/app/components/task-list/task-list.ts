import { Component, OnInit } from '@angular/core';
import { Task } from '../../services/task';
import { TaskModel } from '../../models/model';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, DatePipe],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {
  tasks: TaskModel[] = [];

  constructor(private taskService: Task) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.tasks = this.taskService.getTasks();
  }

  toggleTask(id: number) {
    this.taskService.toggleTask(id);
    this.loadTasks();
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id);
    this.loadTasks();
  }
}
