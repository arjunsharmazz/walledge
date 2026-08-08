import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { StoreProvider } from './store';
import { AuthProvider } from './auth';
import App from './App';
import './styles.css';
import './enquiry.css';
import './admin.css';
import './mobile-luxury.css';
import './auth.css';

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><HelmetProvider><BrowserRouter><AuthProvider><StoreProvider><App /></StoreProvider></AuthProvider></BrowserRouter></HelmetProvider></React.StrictMode>);
