import NoteCard from './NoteCard';

function NotesList({ notes, onEdit, onDelete }) {
    if (notes.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">📭</div>
                <h3>No notes yet</h3>
                <p>Create your first note using the form above!</p>
            </div>
        );
    }

    return (
        <div className="notes-grid">
            {notes.map((note, index) => (
                <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    style={{ animationDelay: `${index * 0.05}s` }}
                />
            ))}
        </div>
    );
}

export default NotesList;
