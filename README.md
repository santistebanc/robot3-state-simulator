# Robot3 State Simulator

A minimal state machine simulator built with React, TypeScript, and Robot3.

## Features

- **Real Robot3**: Uses the actual Robot3 library for state management
- **Interactive UI**: Click buttons to transition between states
- **State History**: Track all state transitions
- **TypeScript**: Full type safety
- **Minimal Design**: Clean, focused interface

## Usage

```bash
npm install
npm run dev
```

Open `http://localhost:3002/` to use the simulator.

## State Machine

The simulator includes a game state machine with these states:
- `idle` - Main menu
- `playing` - Game in progress  
- `paused` - Game paused
- `levelTransition` - Level complete
- `inventory` - Managing items
- `gameOver` - Game ended

## Tech Stack

- React 18 + TypeScript
- Robot3 for state management
- Vite for build tooling
- Custom React hook (`useRobot3Machine`) for Robot3 integration

## Project Structure

```
src/
├── main.tsx              # React entry point
├── App.tsx               # Main component
├── App.css               # Styling
├── gameStateMachine.ts   # Robot3 state machine definition
├── useRobot3Machine.ts   # Custom React hook for Robot3
└── types.ts              # TypeScript type definitions
```
