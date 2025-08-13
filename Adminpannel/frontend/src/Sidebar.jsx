
import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';
import { MdSpaceDashboard } from "react-icons/md";
import { IoHome } from "react-icons/io5";
import { IoMdPeople } from "react-icons/io";
import { FaRegUser } from "react-icons/fa";
import { FaBookReader } from "react-icons/fa";
import { GrUserAdmin } from "react-icons/gr";
import { SlLogout } from "react-icons/sl";



const Sidebar = () => {
  return (
    <div style={{ width: '250px', height: '100vh', backgroundColor: '#f8f9fa', padding: '20px' }} className="sidebar">
      <h2 className="sidebar-title">Admin Panel</h2>
      <ul className="sidebar-menu">
        <li><IoHome /><Link to="/home">Home</Link></li>
        <li><MdSpaceDashboard /><Link to="/dashboard">Dashboard</Link></li>
        <li><IoMdPeople /><Link to="/role">Role</Link></li>
        <li><FaRegUser /><Link to="/user">User</Link></li>
        <li><FaBookReader /><Link to="/Createcourse">Create Course</Link></li>
         <li><SlLogout /><Link to="https://localhost:5173">Logout</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;
