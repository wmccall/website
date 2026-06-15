import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import AppContainer from './AppContainer';
import configureStore from '../store/configureStore';

it('renders without crashing', () => {
  const store = configureStore();
  render(
    <Provider store={store}>
      <AppContainer />
    </Provider>,
  );
});
