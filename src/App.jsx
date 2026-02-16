import React from 'react';
import UserDirectory from './components/Problem1/UserDirectory';
import CharacterCounter from './components/Problem2/CharacterCounter';
import TemperatureConverter from './components/Problem3/TemperatureConverter';
import FocusTracker from './components/Problem4/FocusTracker';
import './styles.css';

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>React Weekly Assignment: Week 3</h1>
      </header>
      <main className="grid-container">
        <UserDirectory />
        <CharacterCounter />
        <TemperatureConverter />
        <FocusTracker />
      </main>
    </div>
  );
}

export default App;
