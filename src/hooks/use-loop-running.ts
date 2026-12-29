import { createContext, useContext } from "react";

/** False while the drawing around it is scrolled out of view. */
export const LoopRunningContext = createContext(true);

export function useLoopRunning(): boolean {
  return useContext(LoopRunningContext);
}
