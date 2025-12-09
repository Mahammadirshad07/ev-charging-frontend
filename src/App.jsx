import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/user/UserDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import CreateBunk from './pages/admin/CreateBunk';
import ManageSlots from './pages/admin/ManageSlots';
import SearchBunks from './pages/user/SearchBunks';
import BunkDetails from './pages/user/BunkDetails';


function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/create-bunk" element={<CreateBunk />} />
          <Route path="/manage-slots/:bunkId" element={<ManageSlots />} />
          <Route path="/search-bunks" element={<SearchBunks />} />
          <Route path="/bunk/:bunkId" element={<BunkDetails />} />


        </Routes>
      </div>
    </Router>
  );
}

export default App;
