import express from 'express';
import * as notesController from '../controllers/notesController.js';

const router = express.Router();

// GET /notes - Get all notes
router.get('/', notesController.getNotes);

// POST /notes - Create a new note
router.post('/', notesController.createNote);

// PUT /notes/:id - Update a note (bonus feature)
router.put('/:id', notesController.updateNote);

// DELETE /notes/:id - Delete a note
router.delete('/:id', notesController.deleteNote);

export default router;
