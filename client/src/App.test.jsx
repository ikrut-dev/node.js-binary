import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('switches from registration to sign in', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: 'Sign Up' })).toBeInTheDocument();
  fireEvent.click(screen.getByText('Sign In'));
  expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
});
