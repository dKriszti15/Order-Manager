import React, { createContext, useState, useMemo } from 'react';

interface RefetchContextType {
  refetchFn: (() => void) | null;
  setRefetchFn: React.Dispatch<React.SetStateAction<(() => void) | null>>;
}

const RefetchContext = createContext<RefetchContextType | undefined>(undefined);

function RefProvider({ children }: { children: React.ReactNode }) {
  const [refetchFn, setRefetchFn] = useState<(() => void) | null>(null);

  const contextValue = useMemo(() => ({ refetchFn, setRefetchFn }), [refetchFn, setRefetchFn]);

  return <RefetchContext.Provider value={contextValue}>{children}</RefetchContext.Provider>;
}

export default RefetchContext;
export { RefProvider };
