import React, { useState, useEffect } from 'react';

// Custom Hook: useCharacterLimit
const useCharacterLimit = (limit) => {
    const [text, setText] = useState('');
    const [remaining, setRemaining] = useState(limit);
    const [isWarning, setIsWarning] = useState(false);

    useEffect(() => {
        const charsUsed = text.length;
        setRemaining(limit - charsUsed);
        setIsWarning(limit - charsUsed <= 10);
    }, [text, limit]);

    const handleChange = (e) => {
        const newText = e.target.value;
        if (newText.length <= limit) {
            setText(newText);
        }
    };

    return { text, remaining, isWarning, handleChange };
};

// Component: CharacterCounter
const CharacterCounter = () => {
    const LIMIT = 50;
    const { text, remaining, isWarning, handleChange } = useCharacterLimit(LIMIT);

    return (
        <div className="problem-container">
            <h3>Problem 2: Character Counter</h3>
            <textarea
                value={text}
                onChange={handleChange}
                placeholder="Type a message (max 50 chars)..."
                className="input-field textarea-field"
            />
            <div className="stats">
                <p>Total Characters: {text.length}</p>
                <p>Remaining: {remaining}</p>
            </div>
            {isWarning && <p className="warning-msg">Warning: Less than 10 characters remaining!</p>}
        </div>
    );
};

export default CharacterCounter;
