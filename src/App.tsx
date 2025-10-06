import React from 'react';
import gameMachine from './gameStateMachine';
import useRobot3Machine from './useRobot3Machine';
import './App.css';

const App: React.FC = () => {
  const { current, send, reset, stateHistory } = useRobot3Machine(gameMachine);

  const currentState = current.name;
  const availableTransitions = current.transitions || [];


  return (
    <div className="app">
      <main className="app-main">
        <div className={`current-state ${currentState}`}>
          {currentState}
        </div>

        <div className="action-buttons">
          {availableTransitions.map((event: string, index: number) => (
            <button
              key={index}
              className="action-button"
              onClick={() => send(event)}
            >
              {event}
            </button>
          ))}
        </div>

        <div className="history">
          {stateHistory.map((state, index) => (
            <span
              key={index}
              className={`history-item ${state === currentState ? 'current' : ''}`}
            >
              {state}
            </span>
          ))}
        </div>

        <button className="reset-button" onClick={() => reset()}>
          Reset
        </button>
      </main>
    </div>
  );
};

export default App;