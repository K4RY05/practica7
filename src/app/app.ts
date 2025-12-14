import { Component, signal } from '@angular/core';
import { TaskForm } from "./components/task-form/task-form";
import { TaskList } from "./components/task-list/task-list";
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [TaskForm, TaskList, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('practica7');
}
