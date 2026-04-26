import { Component, OnInit } from '@angular/core';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

interface KanbanTask {
  title: string;
  description: string;
  dueDate: string;
}

@Component({
  selector: 'app-kanban',
  imports: [DragDropModule, FormsModule, NgFor, NgIf],
  templateUrl: './kanban.html',
  styleUrl: './kanban.scss'
})
export class Kanban implements OnInit {
  todo: KanbanTask[] = [];
  doing: KanbanTask[] = [];
  done: KanbanTask[] = [];

  showModal = false;
  selectedColumn: KanbanTask[] | null = null;
  editingIndex: number | null = null;

  title = '';
  description = '';
  dueDate = '';

  ngOnInit() {
    const saved = localStorage.getItem('taskforge_kanban');

    if (saved) {
      const data = JSON.parse(saved);
      this.todo = data.todo || [];
      this.doing = data.doing || [];
      this.done = data.done || [];
    } else {
      this.todo = [
        { title: 'Diseño UI', description: 'Crear pantallas principales.', dueDate: '2026-05-01' }
      ];
      this.doing = [
        { title: 'Dashboard', description: 'Mejorar métricas y tarjetas.', dueDate: '2026-05-03' }
      ];
      this.done = [
        { title: 'Setup inicial', description: 'Proyecto Angular creado.', dueDate: '2026-04-25' }
      ];
      this.saveKanban();
    }
  }

  drop(event: CdkDragDrop<KanbanTask[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }

    this.saveKanban();
  }

  openModal(column: KanbanTask[]) {
    this.selectedColumn = column;
    this.editingIndex = null;
    this.title = '';
    this.description = '';
    this.dueDate = '';
    this.showModal = true;
  }

  editTask(column: KanbanTask[], index: number) {
    const task = column[index];
    this.selectedColumn = column;
    this.editingIndex = index;
    this.title = task.title;
    this.description = task.description;
    this.dueDate = task.dueDate;
    this.showModal = true;
  }

  saveTask() {
    if (!this.selectedColumn || !this.title.trim() || !this.description.trim() || !this.dueDate) return;

    const task: KanbanTask = {
      title: this.title.trim(),
      description: this.description.trim(),
      dueDate: this.dueDate
    };

    if (this.editingIndex !== null) {
      this.selectedColumn[this.editingIndex] = task;
    } else {
      this.selectedColumn.push(task);
    }

    this.saveKanban();
    this.closeModal();
  }

  deleteTask(column: KanbanTask[], index: number) {
    column.splice(index, 1);
    this.saveKanban();
  }

  closeModal() {
    this.showModal = false;
    this.selectedColumn = null;
    this.editingIndex = null;
    this.title = '';
    this.description = '';
    this.dueDate = '';
  }

  private saveKanban() {
    localStorage.setItem('taskforge_kanban', JSON.stringify({
      todo: this.todo,
      doing: this.doing,
      done: this.done
    }));
  }
}
