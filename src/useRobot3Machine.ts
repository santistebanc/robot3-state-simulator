import { useState, useRef, useCallback } from "react";
import { interpret, Machine } from "robot3";
import { UseRobot3Return } from "./types";

const useRobot3Machine = (machine: Machine): UseRobot3Return => {
  const [stateHistory, setStateHistory] = useState([machine.current]);

  const createOnChange = useCallback(() => (service: any) => {
    const newState = service.machine.current;
    setStateHistory((prev) => {
      const currentState = prev[prev.length - 1];
      if (newState && newState !== currentState) {
        return [...prev, newState];
      }
      return prev;
    });
  }, []);

  const machineRef = useRef<ReturnType<typeof interpret> | null>(null);

  // Initialize the machine only once
  if (!machineRef.current) {
    machineRef.current = interpret(machine, createOnChange());
  }

  const send = (event: string) => {
    if (machineRef.current) {
      machineRef.current.send(event);
    }
  };

  const reset = useCallback(() => {
    machineRef.current = interpret(machine, createOnChange());
    setStateHistory([machine.current]);
  }, [machine, createOnChange]);

  const currentState = stateHistory[stateHistory.length - 1];

  const getAvailableTransitions = (): string[] => {
    if (!machineRef.current) return [];
    
    const states = machineRef.current.machine.states as Record<string, any>;
    const stateDef = states[currentState];

    if (stateDef && stateDef.transitions) {
      return Array.from(stateDef.transitions.keys()) as string[];
    }

    return [];
  };


  return {
    current: { name: currentState, transitions: getAvailableTransitions() },
    send,
    reset,
    stateHistory,
  };
};

export default useRobot3Machine;
