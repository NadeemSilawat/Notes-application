import * as notesService from '../services/notesService.js';

export const getNotes = (req, res) => {
    const notes = notesService.getAllNotes();
    res.status(200).json({
        success: true,
        count: notes.length,
        data: notes
    });
};

export const createNote = (req, res) => {
    const { title, description } = req.body;

    if (!title || title.trim() === '') {
        return res.status(400).json({
            success: false,
            error: 'Title is required and cannot be empty'
        });
    }

    const note = notesService.createNote(title.trim(), description?.trim() || '');
    res.status(201).json({
        success: true,
        message: 'Note created successfully',
        data: note
    });
};

export const updateNote = (req, res) => {
    const id = parseInt(req.params.id, 10);
    const { title, description } = req.body;

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            error: 'Invalid note ID'
        });
    }

    if (title !== undefined && title.trim() === '') {
        return res.status(400).json({
            success: false,
            error: 'Title cannot be empty'
        });
    }

    const updatedNote = notesService.updateNote(
        id,
        title?.trim(),
        description?.trim()
    );

    if (!updatedNote) {
        return res.status(404).json({
            success: false,
            error: 'Note not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Note updated successfully',
        data: updatedNote
    });
};

export const deleteNote = (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            error: 'Invalid note ID'
        });
    }

    const deleted = notesService.deleteNote(id);

    if (!deleted) {
        return res.status(404).json({
            success: false,
            error: 'Note not found'
        });
    }

    res.status(200).json({
        success: true,
        message: 'Note deleted successfully'
    });
};
