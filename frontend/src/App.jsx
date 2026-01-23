import { useState, useEffect } from 'react';
import { StickyNote } from 'lucide-react';
import { fetchNotes, createNote, updateNote, deleteNote } from './services/api';
import NoteForm from './components/NoteForm';
import NotesList from './components/NotesList';
import EditNoteModal from './components/EditNoteModal';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingNote, setEditingNote] = useState(null);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        loadNotes();
    }, []);

    useEffect(() => {
        if (toast) {
            const timer = setTimeout(() => setToast(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [toast]);

    const loadNotes = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetchNotes();
            setNotes(response.data || []);
        } catch (err) {
            setError('Failed to load notes. Please make sure the server is running.');
            console.error('Error loading notes:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateNote = async (title, description) => {
        try {
            setError(null);
            const response = await createNote(title, description);
            setNotes(prev => [response.data, ...prev]);
            showToast('Note created successfully!', 'success');
        } catch (err) {
            setError(err.message);
            showToast('Failed to create note', 'error');
        }
    };

    const handleUpdateNote = async (id, title, description) => {
        try {
            setError(null);
            const response = await updateNote(id, title, description);
            setNotes(prev => prev.map(note =>
                note.id === id ? response.data : note
            ));
            setEditingNote(null);
            showToast('Note updated successfully!', 'success');
        } catch (err) {
            setError(err.message);
            showToast('Failed to update note', 'error');
        }
    };

    const handleDeleteNote = async (id) => {
        try {
            setError(null);
            await deleteNote(id);
            setNotes(prev => prev.filter(note => note.id !== id));
            showToast('Note deleted successfully!', 'success');
        } catch (err) {
            setError(err.message);
            showToast('Failed to delete note', 'error');
        }
    };

    const showToast = (message, type) => {
        setToast({ message, type });
    };

    return (
        <div className="app">
            <div className="container">
                <header className="header">
                    <h1><StickyNote size={32} /> Orbis Notes</h1>
                    <p>Capture your thoughts, ideas, and inspirations</p>
                </header>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <div className="note-form-container">
                    <h2>Add a new note</h2>
                    <NoteForm onSubmit={handleCreateNote} />
                </div>

                <section className="notes-section">
                    <h2>
                        Your Notes
                        {notes.length > 0 && (
                            <span className="notes-count">{notes.length}</span>
                        )}
                    </h2>

                    {loading ? (
                        <LoadingSpinner />
                    ) : (
                        <NotesList
                            notes={notes}
                            onEdit={setEditingNote}
                            onDelete={handleDeleteNote}
                        />
                    )}
                </section>

                {editingNote && (
                    <EditNoteModal
                        note={editingNote}
                        onSave={handleUpdateNote}
                        onClose={() => setEditingNote(null)}
                    />
                )}

                {toast && (
                    <div className={`toast toast-${toast.type}`}>
                        {toast.message}
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;
