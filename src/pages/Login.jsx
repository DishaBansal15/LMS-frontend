import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Login.css';
import { Link } from 'react-router-dom';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post('https://lms-backend-s6i0.onrender.com/api/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.user.role);
      localStorage.setItem('name', res.data.user.name);
      toast.success(' Login successful! Redirecting...', {
        position: 'top-right',
        autoClose: 3000,
      });
      setTimeout(() => navigate('/dashboard'), 3000);
    } catch (err) {
      toast.error(` ${err.response?.data || 'Login failed'}`, {
        position: 'top-right',
        autoClose: 4000,
      });
    }
  };

  return (
    <div className="login-container">
     <button className="home-button" onClick={() => navigate('/')}>
  🏠 Home
</button>


      <ToastContainer />
      
      <h2 className="login-title">Login to your account</h2>

      <input
        className="login-input"
        type="email"
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        className="login-input"
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button className="login-button" onClick={handleLogin}>
        Login
      </button>
    </div>
  );
};

export default Login;
