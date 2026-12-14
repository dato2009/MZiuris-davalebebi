
import {
    getAllTodos,
    getTodoById,
    updateTodo
} from '../models/todoModel.js';

export function getTodos(req, res) {
    const todos = getAllTodos(req.user.id);

    return res.status(200).json(todos);
}

export function getTodo(req, res) {
    const id = Number(req.params.id);
    if (!/^[1-9]\d*$/.test(req.params.id) || !Number.isSafeInteger(id)) {
        return res.status(400).json({ error: 'Invalid todo ID' });
    }

    const todo = getTodoById(id, req.user.id);

    if (!todo) {
        return res.status(404).json({
            error: 'Todo not found'
        });
    }

    return res.status(200).json(todo);
}

export function editTodo(req, res) {
    const id = Number(req.params.id);
    if (!/^[1-9]\d*$/.test(req.params.id) || !Number.isSafeInteger(id)) {
        return res.status(400).json({ error: 'Invalid todo ID' });
    }

    const { title, completed } = req.body ?? {};

    if (
        typeof title !== 'string' ||
        !title.trim() ||
        title.trim().length > 500 ||
        typeof completed !== 'boolean'
    ) {
        return res.status(400).json({
            error: 'Title and completion status required'
        });
    }

    const updatedTodo = updateTodo(
        id,
        req.user.id,
        title.trim(),
        completed
    );

    if (!updatedTodo) {
        return res.status(404).json({
            error: 'Todo not found'
        });
    }

    return res.status(200).json(updatedTodo);
}
