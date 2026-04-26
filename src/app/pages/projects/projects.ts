import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

interface Project {
  name: string;
  description: string;
  github: string;
  document: string;
}

@Component({
  selector: 'app-projects',
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects implements OnInit {
  projects: Project[] = [];

  name = '';
  description = '';
  github = '';
  document = '';
  showModal = false;

  ngOnInit() {
    const saved = localStorage.getItem('forgeflow_projects');

    this.projects = saved ? JSON.parse(saved) : [
      {
        name: 'Proyecto Angular Avanzado',
        description: 'Aplicación ForgeFlow con login, dashboard, proyectos, tareas y Kanban.',
        github: '',
        document: ''
      }
    ];

    this.saveProjects();
  }

  openModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.clearForm();
  }

  saveProject() {
    if (!this.name.trim()) return;

    this.projects.push({
      name: this.name.trim(),
      description: this.description.trim(),
      github: this.github.trim(),
      document: this.document.trim()
    });

    this.saveProjects();
    this.closeModal();
  }

  deleteProject(index: number) {
    this.projects.splice(index, 1);
    this.saveProjects();
  }

  private clearForm() {
    this.name = '';
    this.description = '';
    this.github = '';
    this.document = '';
  }

  private saveProjects() {
    localStorage.setItem('forgeflow_projects', JSON.stringify(this.projects));
  }
}
