import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '../../data');
const DATA_FILE = path.join(DATA_DIR, 'notes.json');

let notes = [];
let nextId = 1;

const initializeStorage = () => {
    try {
        if (!fs.existsSync(DATA_DIR)) {
            // Note: This might fail on Vercel, but we catch it
            try {
                fs.mkdirSync(DATA_DIR, { recursive: true });
            } catch (e) {
                console.warn('Could not create data directory, likely read-only filesystem');
            }
        }

        if (fs.existsSync(DATA_FILE)) {
            const fileContent = fs.readFileSync(DATA_FILE, 'utf-8');
            const data = JSON.parse(fileContent);
            notes = data.notes || [];
            nextId = data.nextId || 1;
        }
    } catch (error) {
        console.error('Error initializing storage:', error.message);
        notes = [];
        nextId = 1;
    }
};

const saveToFile = () => {
    try {
        const data = {
            notes,
            nextId,
            lastUpdated: new Date().toISOString()
        };
        // This will likely fail on Vercel, so we just log a warning instead of throwing
        fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
        console.warn('Note: Persistent storage not available in this environment. Changes will be memory-only.');
    }
};

initializeStorage();

export const getAllNotes = () => {
    return notes;
};

export const getNoteById = (id) => {
    return notes.find(note => note.id === id);
};

export const createNote = (title, description = '') => {
    const note = {
        id: nextId++,
        title,
        description,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    notes.push(note);
    saveToFile();
    return note;
};

export const updateNote = (id, title, description) => {
    const noteIndex = notes.findIndex(note => note.id === id);
    if (noteIndex === -1) {
        return null;
    }

    notes[noteIndex] = {
        ...notes[noteIndex],
        title: title !== undefined ? title : notes[noteIndex].title,
        description: description !== undefined ? description : notes[noteIndex].description,
        updatedAt: new Date().toISOString()
    };

    saveToFile();
    return notes[noteIndex];
};

export const deleteNote = (id) => {
    const noteIndex = notes.findIndex(note => note.id === id);
    if (noteIndex === -1) {
        return false;
    }
    notes.splice(noteIndex, 1);
    saveToFile();
    return true;
};
