'use client';

import { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { store } from '../store/store';
import { QueryProviders } from './query-providers';

const Providers = ({ children }: { children: ReactNode }) => {
  return (
    <Provider store={store}>
      <QueryProviders>{children}</QueryProviders>
    </Provider>
  );
};

export default Providers;
