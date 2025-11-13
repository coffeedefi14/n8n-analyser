"use client";

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";

// Define the shape of the data stored in memory
interface MemoryState {
  workflow: unknown | null;
  agentSpecifications: any[] | null;
  specialistAgentResults: Map<string, any>;
  finalResult: Record<string, any> | null;
  logs: string[];
}

// Define the shape of the context value
interface MemoryContextType extends MemoryState {
  setWorkflow: (workflow: unknown | null) => void;
  setAgentSpecifications: (specs: any[] | null) => void;
  addSpecialistResult: (agentId: string, result: any) => void;
  setFinalResult: (result: Record<string, any> | null) => void;
  addLogs: (newLogs: string[]) => void;
  resetMemory: () => void;
}

// Create the context with a default value
const MemoryContext = createContext<MemoryContextType | undefined>(undefined);

// Define the provider component
interface MemoryProviderProps {
  children: ReactNode;
}

const initialState: MemoryState = {
  workflow: null,
  agentSpecifications: null,
  specialistAgentResults: new Map(),
  finalResult: null,
  logs: [],
};

export function MemoryProvider({ children }: MemoryProviderProps) {
  const [memory, setMemory] = useState<MemoryState>(initialState);

  const setWorkflow = useCallback((workflow: unknown | null) => {
    setMemory((prev) => ({ ...prev, workflow }));
  }, []);

  const setAgentSpecifications = useCallback((specs: any[] | null) => {
    setMemory((prev) => ({ ...prev, agentSpecifications: specs }));
  }, []);

  const addSpecialistResult = useCallback((agentId: string, result: any) => {
    setMemory((prev) => {
      const newResults = new Map(prev.specialistAgentResults);
      newResults.set(agentId, result);
      return { ...prev, specialistAgentResults: newResults };
    });
  }, []);

  const setFinalResult = useCallback((result: Record<string, any> | null) => {
    setMemory((prev) => ({ ...prev, finalResult: result }));
  }, []);

  const addLogs = useCallback((newLogs: string[]) => {
    setMemory((prev) => ({ ...prev, logs: [...prev.logs, ...newLogs] }));
  }, []);

  const resetMemory = useCallback(() => {
    setMemory(initialState);
  }, []);

  const value = {
    ...memory,
    setWorkflow,
    setAgentSpecifications,
    addSpecialistResult,
    setFinalResult,
    addLogs,
    resetMemory,
  };

  return (
    <MemoryContext.Provider value={value}>{children}</MemoryContext.Provider>
  );
}

// Create a custom hook for easy access to the context
export function useMemory() {
  const context = useContext(MemoryContext);
  if (context === undefined) {
    throw new Error("useMemory must be used within a MemoryProvider");
  }
  return context;
}
