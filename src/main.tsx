import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@sparrowengg/twigs-react';
import { store } from './app/store';
import { queryClient } from './app/queryClient';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider
          theme={{
            colors: {
              primary500: '#6366f1',
              primary600: '#4f46e5',
              primary700: '#4338ca',
            },
          }}
        >
          <App />
        </ThemeProvider>
      </QueryClientProvider>
    </Provider>
  </StrictMode>
);
