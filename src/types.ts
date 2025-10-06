export interface Robot3State {
  name: string;
  transitions: string[];
}

export interface UseRobot3Return {
  current: Robot3State;
  send: (event: string) => void;
  reset: () => void;
  stateHistory: string[];
}
