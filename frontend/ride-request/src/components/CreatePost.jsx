import { useState } from 'react';
import './createPost.css'

export default function CreatePost({ onCreated, onCancel }) {
    const [startLocation, setStartLocation] = useState('');
    const [endLocation, setEndLocation] = useState('');
    const [body, setBody] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        const trimmedStart = startLocation.trim();
        const trimmedEnd = endLocation.trim();
        const trimmedBody = body.trim();

        if (!trimmedStart || !trimmedEnd || !trimmedBody) {
            setError('All fields are required');
            setSubmitting(false);
            return;
        }

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/posts/create`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ start_location: trimmedStart, 
                    end_location: trimmedEnd, 
                    body: trimmedBody
                    }),
                });

            const data = await res.json();
            if (!res.ok) {
                setError(data.error || 'Could not create post')
                setSubmitting(false);
                return;
            }

            setStartLocation('');
            setEndLocation('');
            setBody('');
            setError('');
            setSubmitting(false);
            onCreated?.();
        } catch {
            setError('Network error: Could not create post');
            setSubmitting(false);
            return;
        }
    }

    return (
        <>
            <form className="create-post" onSubmit={handleSubmit}>
                <input
                    className={'startLocal'}
                    type="text"
                    placeholder="Start Location"
                    value={startLocation}
                    onChange={(e) => {
                        setStartLocation(e.target.value);
                        setError('');
                    }}
                />
                <input
                    className={'endLocal'}
                    type="text"
                    placeholder="End Location"
                    value={endLocation}
                    onChange={(e) => {
                        setEndLocation(e.target.value);
                        setError('');
                    }}
                />
                <textarea
                    className={'postBody'}
                    placeholder="I need..."
                    value={body}
                    onChange={(e) => {
                        setBody(e.target.value);
                        setError('');
                    }}
                />
                <div className="create-post-actions">
                    <button className={'createSubmit'} type="submit" disabled={submitting}>
                        {submitting ? 'Creating...' : 'Create Post'}
                    </button>
                    <button className={'createCancel'} type="button" onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </form>
            {error && <p className={'errorCreate'}>{error}</p>}
        </>
    );
}