import { Injectable } from '@angular/core';
import { TaskModel } from '../models/model';
@Injectable({
  providedIn: 'root'
})
export class Task {
  private storageKey = 'tasks';

    getTasks(): TaskModel[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

    addTask(task: TaskModel) {
    const tasks = this.getTasks();
    tasks.push(task);
    localStorage.setItem(this.storageKey, JSON.stringify(tasks));
  }
  
  updateTask(updatedTask: TaskModel) {
    const tasks = this.getTasks().map(t => 
      t.id === updatedTask.id ? updatedTask : t
    );
    localStorage.setItem(this.storageKey, JSON.stringify(tasks));
  }

  deleteTask(id: number) {
    const tasks = this.getTasks().filter(t => t.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(tasks));
  }

  toggleTask(id: number) {
    const tasks = this.getTasks().map(t => {
      if (t.id === id) t.completed = !t.completed;
      return t;
    });
    localStorage.setItem(this.storageKey, JSON.stringify(tasks));
  }
}
