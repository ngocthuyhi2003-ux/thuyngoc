import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Schedule from './pages/Schedule';
import Savings from './pages/Savings';
import Reports from './pages/Reports';
import Assistant from './pages/Assistant';
import Settings from './pages/Settings';
import { useStore } from './store/useStore';

function App() {
  const store = useStore();

  useEffect(() => {
    // Inject mock data if completely empty
    if (store.transactions.length === 0 && store.debts.length === 0) {
      const state = useStore.getState();
      const mockState = useStore.getInitialState();
      useStore.setState({
        transactions: mockState.transactions,
        tasks: mockState.tasks,
        debts: mockState.debts,
        savings: mockState.savings,
        fixedExpenses: mockState.fixedExpenses
      });
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="savings" element={<Savings />} />
          <Route path="reports" element={<Reports />} />
          <Route path="assistant" element={<Assistant />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
