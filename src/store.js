import React, { createContext, useState, useContext } from 'react';

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const store = {
    data,
    setData,
    loading,
    setLoading,
  };

  return (
    <StoreContext.Provider value={store}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
