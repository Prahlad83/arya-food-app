import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    
    if (email === "test@example.com" && password === "123456") {
      toast.success("Login successful!");
      navigate('/'); 
    } else {
      toast.error("Invalid credentials!");
    }
  };

  return (
    <div className='w-full h-screen flex justify-center items-center bg-slate-100'>
      <form
        onSubmit={handleLogin}
        className='bg-white p-8 rounded-lg shadow-lg w-[350px]'
      >
        <h2 className='text-2xl font-bold mb-4 text-center text-green-600'>Login</h2>

        <input
          type='email'
          placeholder='Email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className='w-full mb-3 px-4 py-2 border rounded-md outline-none'
          required
        />

        <input
          type='password'
          placeholder='Password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className='w-full mb-3 px-4 py-2 border rounded-md outline-none'
          required
        />

        <button
          type='submit'
          className='w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-400 transition-all'
        >
          Login
        </button>

        <p className='text-center text-sm mt-4'>
          Don’t have an account?{' '}
          <Link to="/register" className='text-green-600 font-semibold hover:underline'>
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
