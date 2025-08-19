import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Register.css';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'employee' });
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await axios.post('https://lms-backend-s6i0.onrender.com/api/auth/register', form);
      toast.success('Registered successfully! Redirecting to login...', {
        position: 'top-right',
        autoClose: 3000,
        hideProgressBar: false,
      });
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      toast.error(`❌ ${err.response?.data || 'Registration failed'}`, {
        position: 'top-right',
        autoClose: 4000,
        hideProgressBar: false,
      });
    }
  };

  return (
    <motion.div
      className="register-container"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
        <button className="home-button" onClick={() => navigate('/')}>
  🏠 Home
</button>
      <ToastContainer />
      <h2 className="register-title">Create your account</h2>
      <p className="register-subtitle">Please fill in the details to continue</p>

      <input
        className="register-input"
        placeholder="Full Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        className="register-input"
        type="email"
        placeholder="Email Address"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        className="register-input"
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <select
        className="register-input"
        onChange={(e) => setForm({ ...form, role: e.target.value })}
      >
        <option value="employee">Employee</option>
        <option value="manager">Manager</option>
      </select>

      <button className="register-button" onClick={handleRegister}>
        Register
      </button>
    </motion.div>
  );
};

export default Register;
