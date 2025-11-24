import { Component } from '@angular/core';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {
  tasks: string[] = [
    'Comprar leche', 
    'Estudiar Angular', 
    'Llamar al médico'
  ];

  /**
   * 
   * @param task 
   */
  addNewTask(task: string) {
    this.tasks.push(task);
  }

  /**
   * 
   * @param index 
   */
  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }
}
