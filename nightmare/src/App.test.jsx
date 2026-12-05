import React from 'react';
import {
  BrowserRouter, MemoryRouter, Route, Routes,
} from 'react-router-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import './matchMedia.mock';
import App from './App';
import Toolbar from './components/Toolbar';

test('renders home', async () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );
  const homeElement = await screen.findByText(/home/i);
  expect(homeElement).toBeInTheDocument();
});

test('renders footer', async () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );
  const textElement = await screen.findByText(/Nightmare 3 ©2022 Created by/);
  expect(textElement).toBeInTheDocument();
});

test('toolbar navigates within the router', async () => {
  render(
    <MemoryRouter initialEntries={['/editor']}>
      <Routes>
        <Route path="/" element={<div>Home page</div>} />
        <Route
          path="/editor"
          element={(
            <Toolbar
              filename=""
              onFilenameChange={() => {}}
              onBufferChange={() => {}}
            />
          )}
        />
      </Routes>
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByTitle('home'));
  expect(await screen.findByText('Home page')).toBeInTheDocument();
});
