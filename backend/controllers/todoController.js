
import {
    getAllTodos,
    getTodoById,
    updateTodo
} from '../models/todoModel.js';

export function getTodos(req, res) {
    const todos = getAllTodos();

    return res.status(200).json(todos);
}

export function getTodo(req, res) {
    const id = Number(req.params.id);

    const todo = getTodoById(id);

    if (!todo) {
        return res.status(404).json({
            error: 'Todo not found'
        });
    }

    return res.status(200).json(todo);
}

export function editTodo(req, res) {
    const id = Number(req.params.id);
    const { title, completed } = req.body ?? {};

    const todo = getTodoById(id);

    if (!todo) {
        return res.status(404).json({
            error: 'Todo not found'
        });
    }

    if (
        typeof title !== 'string' ||
        !title.trim() ||
        typeof completed !== 'boolean'
    ) {
        return res.status(400).json({
            error: 'Title and completion status required'
        });
    }

    const updatedTodo = updateTodo(
        id,
        title.trim(),
        completed
    );

    return res.status(200).json(updatedTodo);
}
