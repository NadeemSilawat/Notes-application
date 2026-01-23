import { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';

function NoteForm({ onSubmit, initialTitle = '', initialDescription = '', submitLabel = 'Add Note' }) {
    const [title, setTitle] = useState(initialTitle);
    const [description, setDescription] = useState(initialDescription);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            return;
        }

        setIsSubmitting(true);
        try {
            await onSubmit(title.trim(), description.trim());
            if (submitLabel === 'Add Note') {
                setTitle('');
                setDescription('');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form className="note-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="title">Title *</label>
                <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter note title..."
                    required
                    maxLength={100}
                />
            </div>

            <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter note description (optional)..."
                    rows={4}
                    maxLength={1000}
                />
            </div>

            <button
                type="submit"
                className="btn btn-primary"
                disabled={!title.trim() || isSubmitting}
            >
                {isSubmitting ? (
                    <>
                        <Loader2 className="animate-spin" size={18} />
                        <span>Saving...</span>
                    </>
                ) : (
                    <>
                        <Plus size={18} />
                        <span>{submitLabel}</span>
                    </>
                )}
            </button>
        </form>
    );
}

export default NoteForm;
