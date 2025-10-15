import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { randText } from '@ngneat/falso';
import { MyTodo } from '../models/myTodo.interface';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private http = inject(HttpClient);
  constructor() {}

  getTodos() {
    return this.http.get<MyTodo[]>(
      'https://jsonplaceholder.typicode.com/todos',
    );
  }

  update(todo: MyTodo) {
    return this.http.put<any>(
      `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
      JSON.stringify({
        todo: todo.id,
        title: randText(),
        body: todo.body,
        userId: todo.userId,
      }),
      {
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      },
    );
  }

  delete(todo: MyTodo) {
    return this.http.delete<any>(
      `https://jsonplaceholder.typicode.com/todos/${todo.id}`,
      {
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      },
    );
  }
}
