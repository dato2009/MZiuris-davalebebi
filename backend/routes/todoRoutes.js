
import express from 'express';

import {
    getTodos,
    getTodo,
    editTodo
} from '../controllers/todoController.js';

const router = express.Router();

router.get('/', getTodos);
router.get('/:id', getTodo);
router.patch('/:id', editTodo);

export default router;
