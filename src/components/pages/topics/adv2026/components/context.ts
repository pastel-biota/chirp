import { createContext, type RefObject } from "react";

export const CanvasReadyTimingContext = createContext<RefObject<number | null> | null>(null);

