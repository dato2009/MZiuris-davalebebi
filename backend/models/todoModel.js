
import db from '../database.js';

function toTodo(row) {
    return {
        ...row,
        completed: Boolean(row.completed)
    };
}

export function getAllTodos() {
    return db.prepare(
        'SELECT id, userId, title, completed FROM todos ORDER BY id'
    ).all().map(toTodo);
}

export function getTodoById(id) {
    const todo = db.prepare(
        'SELECT id, userId, title, completed FROM todos WHERE id = ?'
    ).get(id);

    return todo ? toTodo(todo) : undefined;
}

export function updateTodo(id, title, completed) {
    db.prepare(
        'UPDATE todos SET title = ?, completed = ? WHERE id = ?'
    ).run(title, Number(completed), id);

    return getTodoById(id);
}
