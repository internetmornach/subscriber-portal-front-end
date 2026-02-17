
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import PlanSelectionPage from './pages/PlanSelectionPage';
import StatusPage from './pages/StatusPage';
import { Subscriber } from './types';

const App: React.FC = () => {
  const [subscriber, setSubscriber] = useState<Subscriber | null>(null);

  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={subscriber ? <Navigate to="/plans" /> : <LoginPage onAuthSuccess={setSubscriber} />}
          />
          <Route
            path="/plans"
            element={subscriber ? <PlanSelectionPage subscriber={subscriber} /> : <Navigate to="/" />}
          />
          <Route
            path="/status"
            element={subscriber ? <StatusPage subscriber={subscriber} /> : <Navigate to="/" />}
          />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
