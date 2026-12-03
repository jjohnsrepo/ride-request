import { useState } from 'react';

export default function CreatePost() {
    const [startLocation, setStartLocation] = useState('');
    const [endLocation, setEndLocation] = useState('');
    const [body, setBody] = useState('');
    const [error, setError] = useState('');

    const handlesubmit = async (e) => {
        e.preventDefault();

        const trimmedStart = startLocation.trim();
        const trimmedEnd = endLocation.trim();
        const trimmedBody = body.trim();

        if (!trimmedStart || !trimmedEnd || !trimmedBody) {
            setError('All fields are required');
            return;
        }

        try {
        const res = await fetch('/api/posts/create', {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ start_location: trimmedStart, 
            end_location: trimmedEnd, 
            body: trimmedBody
            }),
            }
        )
        const data = await res.json();
        if (!res.ok) {
            setError(data.error || 'Could not create post')
        }} catch {
                setError('Network error: Could not create post');
                return;
            }
        }

    return (
        <>
        <form onSubmit={handlesubmit}>
            <input type="text" placeholder="Start Location" value={startLocation} 
            onChange={(e) => setStartLocation(e.target.value)} />
            <input type="text" placeholder="End Location" value={endLocation} 
            onChange={(e) => setEndLocation(e.target.value)} />
            <textarea placeholder="Body" value={body} 
            onChange={(e) => setBody(e.target.value)} />
            <button type="submit">Create Post</button>
        </form>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        </>
    );
}