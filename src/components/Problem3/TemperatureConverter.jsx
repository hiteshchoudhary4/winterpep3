import React, { useState, useEffect } from 'react';

// Custom Hook: useTemperatureSync
const useTemperatureSync = () => {
    const [celsius, setCelsius] = useState('');
    const [fahrenheit, setFahrenheit] = useState('');
    const [lastEdited, setLastEdited] = useState(null); // 'C' or 'F'

    useEffect(() => {
        if (lastEdited === 'C') {
            if (celsius === '') {
                setFahrenheit('');
            } else {
                const c = parseFloat(celsius);
                const f = (c * 9 / 5) + 32;
                setFahrenheit(isNaN(f) ? '' : f.toFixed(2));
            }
        } else if (lastEdited === 'F') {
            if (fahrenheit === '') {
                setCelsius('');
            } else {
                const f = parseFloat(fahrenheit);
                const c = (f - 32) * 5 / 9;
                setCelsius(isNaN(c) ? '' : c.toFixed(2));
            }
        }
    }, [celsius, fahrenheit, lastEdited]);

    const handleCelsiusChange = (value) => {
        setCelsius(value);
        setLastEdited('C');
    };

    const handleFahrenheitChange = (value) => {
        setFahrenheit(value);
        setLastEdited('F');
    };

    return { celsius, fahrenheit, handleCelsiusChange, handleFahrenheitChange };
};

// Input Component
const TemperatureInput = ({ label, value, onChange }) => (
    <div className="temp-input">
        <label>{label}: </label>
        <input
            type="number"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="input-field"
        />
    </div>
);

// Component: TemperatureConverter
const TemperatureConverter = () => {
    const { celsius, fahrenheit, handleCelsiusChange, handleFahrenheitChange } = useTemperatureSync();

    return (
        <div className="problem-container">
            <h3>Problem 3: Temperature Converter</h3>
            <div className="converter-inputs">
                <TemperatureInput label="Celsius" value={celsius} onChange={handleCelsiusChange} />
                <TemperatureInput label="Fahrenheit" value={fahrenheit} onChange={handleFahrenheitChange} />
            </div>
        </div>
    );
};

export default TemperatureConverter;
