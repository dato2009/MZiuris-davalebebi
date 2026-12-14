
import db from '../database.js';

function toTodo(row) {
    return {
        ...row,
        completed: Boolean(row.completed)
    };
}

export function getAllTodos(userId) {
    return db.prepare(
        'SELECT id, userId, title, completed FROM todos WHERE userId = ? ORDER BY id'
    ).all(userId).map(toTodo);
}

export function getTodoById(id, userId) {
    const todo = db.prepare(
        'SELECT id, userId, title, completed FROM todos WHERE id = ? AND userId = ?'
    ).get(id, userId);

    return todo ? toTodo(todo) : undefined;
}

export function updateTodo(id, userId, title, completed) {
    db.prepare(
        'UPDATE todos SET title = ?, completed = ? WHERE id = ? AND userId = ?'
    ).run(title, Number(completed), id, userId);

    return getTodoById(id, userId);
}
