import { createMachine, state, transition } from "robot3";

const gameMachine = createMachine({
  idle: state(transition("start", "playing"), transition("quit", "gameOver")),

  playing: state(
    transition("pause", "paused"),
    transition("levelComplete", "levelTransition"),
    transition("gameOver", "gameOver"),
    transition("inventory", "inventory")
  ),

  paused: state(
    transition("resume", "playing"),
    transition("quit", "gameOver"),
    transition("restart", "playing")
  ),

  levelTransition: state(
    transition("nextLevel", "playing"),
    transition("mainMenu", "idle"),
    transition("quit", "gameOver")
  ),

  inventory: state(
    transition("close", "playing"),
    transition("useItem", "playing"),
    transition("quit", "gameOver")
  ),

  gameOver: state(
    transition("restart", "playing"),
    transition("mainMenu", "idle"),
    transition("quit", "idle")
  ),
});

export default gameMachine;
