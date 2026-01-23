import { Pencil, Trash2 } from 'lucide-react';

function NoteCard({ note, onEdit, onDelete, style }) {
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            onDelete(note.id);
        }
    };

    return (
        <article className="note-card" style={style}>
            <div className="note-card-header">
                <h3 className="note-card-title">{note.title}</h3>
                <div className="note-card-actions">
                    <button
                        className="btn btn-icon btn-secondary"
                        onClick={() => onEdit(note)}
                        title="Edit note"
                        aria-label="Edit note"
                    >
                        <Pencil size={18} />
                    </button>
                    <button
                        className="btn btn-icon btn-danger"
                        onClick={handleDelete}
                        title="Delete note"
                        aria-label="Delete note"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>

            {note.description && (
                <p className="note-card-description">{note.description}</p>
            )}

            <footer className="note-card-footer">
                <span className="note-card-date">
                    Created: {formatDate(note.createdAt)}
                </span>
                {note.updatedAt !== note.createdAt && (
                    <span className="note-card-date">
                        Updated: {formatDate(note.updatedAt)}
                    </span>
                )}
            </footer>
        </article>
    );
}

export default NoteCard;
