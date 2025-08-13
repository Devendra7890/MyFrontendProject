import React from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Coursedetail from './Coursedetail';

import Dashboard from './Dashboard';
import Home from './Home';
import Role from './role';
import User from './user';

import Createcourse from './Createcourse';
import { Table } from 'react-bootstrap';


const App = () => {
  return (
    <Router>
      <Navbar />
      <div style={{display:"flex"}}>
        <div><Sidebar /></div>
        <div style={{ padding: '20px' }}>
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/role" element={<Role />} />
            <Route path="/user" element={<User />} />
            <Route path="/createcourse" element={<Createcourse />} />
            <Route path="/course/:id" element={<Coursedetail />} />
          </Routes>
          <Table />
        </div>
      </div>
    </Router> 
    

  );
};

export default App;

