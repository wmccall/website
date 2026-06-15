import React from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import AppContainer from './app/AppContainer';
import configureStore from './store/configureStore';

import './stylesheets/index.scss';

const store = configureStore();

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <AppContainer />
  </Provider>,
);
