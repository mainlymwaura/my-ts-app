// src/App.test.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App'; // Must match the export

test('renders app title', () => {
  render(<App />);
  const titleElement = screen.getByText(/My TypeScript App/i);
  expect(titleElement).toBeInTheDocument();
});