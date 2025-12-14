import { Component, EventEmitter, Output } from '@angular/core';
import { Task } from '../../services/task';
import { TaskModel } from '../../models/model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-task-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
title = '';
  description = '';
  @Output() taskAdded = new EventEmitter<void>();

  constructor(private taskService: Task) {}

  addTask() {
    if (!this.title.trim()) return;

    const newTask: TaskModel = {
      id: Date.now(),
      title: this.title,
      description: this.description,
      completed: false,
      createdAt: new Date()
    };

    this.taskService.addTask(newTask);
    this.title = '';
    this.description = '';
    this.taskAdded.emit();
  }
}