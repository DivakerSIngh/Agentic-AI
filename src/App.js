import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Register from './components/Register';
// import Login from './Login';
// import Dashboard from './Dashboard';
import './App.css';
import Login from './components/auth/Login';
import Layout from './components/Layout';

function App() {
    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/" element={<Layout />}>
                        {/* <Route index element={<Home />} /> */}
                        <Route path="/register" element={<Register />} />
                    </Route>
                    <Route path="/login" element={<Login />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
