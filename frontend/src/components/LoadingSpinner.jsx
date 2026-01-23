import { Loader2 } from 'lucide-react';

function LoadingSpinner() {
    return (
        <div className="loading-state">
            <Loader2 className="animate-spin" size={48} color="var(--accent-primary)" />
            <p>Loading notes...</p>
        </div>
    );
}

export default LoadingSpinner;
