"use client";

import { createContext, useContext, useState } from "react";
const GeneralContext = createContext({});
export default function GeneralContextProvider({ children }) {
  const [sessionId, setSessionId] = useState(false);
  const [userId, setUserId] = useState(false);
  return (
    <GeneralContext.Provider
      value={{ userId, setUserId, sessionId, setSessionId }}
    >
      {children}
    </GeneralContext.Provider>
  );
}

export const useGeneralContext = () => useContext(GeneralContext);
