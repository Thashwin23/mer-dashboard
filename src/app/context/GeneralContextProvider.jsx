"use client";

import { createContext, useContext, useState } from "react";
const GeneralContext = createContext({});
export default function GeneralContextProvider({ children }) {
  const [sessionId, setSessionId] = useState(false);
  return (
    <GeneralContext.Provider value={{ sessionId, setSessionId }}>
      {children}
    </GeneralContext.Provider>
  );
}

export const useGeneralContext = () => useContext(GeneralContext);
