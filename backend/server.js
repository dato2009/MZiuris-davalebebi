
import './config.js';

import express from 'express';
import cors from 'cors';

import { getJwtSecret } from './config.js';
import authRoutes from './routes/authRoutes.js';
import todoRoutes from './routes/todoRoutes.js';

getJwtSecret();

const app = express();

app.use(cors());

app.use(express.json({ limit: '100kb' }));

app.use('/api', authRoutes);
app.use('/api/todos', todoRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found'
    });
});

app.use((err, req, res, next) => {
    console.error(err);

    res.status(err.status || 500).json({
        error: 'Request failed'
    });
});

app.listen(3000, '0.0.0.0', () => {
    console.log('API running on port 3000');
});
