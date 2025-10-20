// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';

// START: I-ADD KINI NGA MGA IMPORTS
import 'bootstrap/dist/css/bootstrap.min.css'; 
import './index.css'; // Ato ning gamiton para sa custom styles unya
// END: I-ADD KINI

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);