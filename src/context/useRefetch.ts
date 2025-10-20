import { useContext } from 'react';
import RefetchContext from './refetchContext';

const useRefetch = () => {
  const context = useContext(RefetchContext);

  if (!context) {
    throw new Error('useRefetch must be used within a RefProvider');
  }

  return context;
};

export default useRefetch;
