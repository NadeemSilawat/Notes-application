import express from 'express';
import cors from 'cors';
import notesRoutes from './routes/notesRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/notes', notesRoutes);

app.get('/', (req, res) => {
    res.json({
        message: 'Notes API is running',
        endpoints: {
            'GET /notes': 'Get all notes',
            'POST /notes': 'Create a new note',
            'PUT /notes/:id': 'Update a note',
            'DELETE /notes/:id': 'Delete a note'
        }
    });
});

app.use(errorHandler);

export default app;
