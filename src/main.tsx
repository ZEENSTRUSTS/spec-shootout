import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { CrashGuard } from './components/CrashGuard';
import './tailwind.css';
import './styles.css';
import './pages.css';
import './home.css';
import './report.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <CrashGuard>
      <App />
    </CrashGuard>
  </React.StrictMode>,
);
