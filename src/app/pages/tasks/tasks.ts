import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

interface Task {
  title: string;
  description: string;
  dueDate: string;
}

@Component({
  selector: 'app-tasks',
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './tasks.html',
  styleUrl: './tasks.scss'
})
export class Tasks implements OnInit {
  tasks: Task[] = [];
  title = '';
  description = '';
  dueDate = '';
  editingIndex: number | null = null;
  showModal = false;

  ngOnInit() {
    const savedTasks = localStorage.getItem('taskforge_tasks');
    this.tasks = savedTasks ? JSON.parse(savedTasks) : [
      {
        title: 'Diseñar UI',
        description: 'Crear la interfaz principal de TaskForge.',
        dueDate: '2026-05-01'
      }
    ];
  }

  openModal() {
    this.clearForm();
    this.showModal = true;
  }

  saveTask() {
    if (!this.title.trim() || !this.description.trim() || !this.dueDate) return;

    const task: Task = {
      title: this.title.trim(),
      description: this.description.trim(),
      dueDate: this.dueDate
    };

    if (this.editingIndex !== null) {
      this.tasks[this.editingIndex] = task;
    } else {
      this.tasks.push(task);
    }

    this.saveTasks();
    this.closeModal();
  }

  editTask(index: number) {
    const task = this.tasks[index];
    this.title = task.title;
    this.description = task.description;
    this.dueDate = task.dueDate;
    this.editingIndex = index;
    this.showModal = true;
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
    this.saveTasks();
  }

  closeModal() {
    this.showModal = false;
    this.clearForm();
  }

  private clearForm() {
    this.title = '';
    this.description = '';
    this.dueDate = '';
    this.editingIndex = null;
  }

  private saveTasks() {
    localStorage.setItem('taskforge_tasks', JSON.stringify(this.tasks));
  }
}
