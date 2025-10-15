import { Component, inject, OnInit, signal } from '@angular/core';
import { MyTodo } from './models/myTodo.interface';
import { TodoService } from './services/todo.service';

@Component({
  imports: [],
  selector: 'app-root',
  template: `
    @for (todo of todos(); track todo.id) {
      {{ todo.title }}
      <button (click)="update(todo)">Update</button>
      <button (click)="delete(todo)">Delete</button>
    }
  `,
  styles: [],
})
export class AppComponent implements OnInit {
  private todoService = inject(TodoService);

  todos = signal<MyTodo[]>([]);

  ngOnInit(): void {
    this.todoService.getTodos().subscribe((todos) => {
      this.todos.set(todos);
    });
  }

  update(todo: MyTodo) {
    this.todoService.update(todo).subscribe((todoUpdated) => {
      const currentTodos = this.todos().map((t) =>
        t.id === todoUpdated.id ? todoUpdated : t,
      );
      this.todos.set(currentTodos);
    });
  }

  delete(todo: MyTodo) {
    this.todoService.delete(todo).subscribe(() => {
      const currentTodos = this.todos().filter((t) => t.id !== todo.id);
      this.todos.set(currentTodos);
    });
  }
}
