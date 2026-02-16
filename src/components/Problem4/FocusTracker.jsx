import React, { useState, useRef, useEffect } from 'react';

// Component: FocusTracker
const FocusTracker = () => {
    const inputRef = useRef(null);
    const [messages, setMessages] = useState([]);
    const [currentMessage, setCurrentMessage] = useState('');
    const [focusCount, setFocusCount] = useState(0);

    // Requirement: Tracks how many times the input gains focus.
    const handleFocus = () => {
        setFocusCount(prev => prev + 1);
    };

    // Requirement: Stores a history of messages typed
    // We'll add to history when user presses Enter
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && currentMessage.trim()) {
            setMessages(prev => [...prev, currentMessage]);
            setCurrentMessage('');
        }
    };

    // Requirement: Provides a button to focus the input programmatically.
    const focusInput = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    return (
        <div className="problem-container">
            <h3>Problem 4: Focus Tracker</h3>
            <div className="tracker-controls">
                <input
                    ref={inputRef}
                    type="text"
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    onFocus={handleFocus}
                    onKeyDown={handleKeyDown}
                    placeholder="Type and press Enter..."
                    className="input-field"
                />
                <button onClick={focusInput} className="action-btn">Focus Input</button>
            </div>
            <p>Focus Count: {focusCount}</p>
            <div className="history">
                <h4>Message History:</h4>
                <ul>
                    {messages.map((msg, index) => (
                        <li key={index}>{msg}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default FocusTracker;
