import React from 'react';
import { RouterProvider } from 'react-router';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { ToastContainer } from 'react-toastify';

import GlobalStyle from './styles/Global';

import store, { persistor } from './store';
import router from './routes';

function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <GlobalStyle />
        <ToastContainer autoClose={3000} theme="colored" />
        <RouterProvider router={router} />
      </PersistGate>
    </Provider>
  );
}

export default App;
