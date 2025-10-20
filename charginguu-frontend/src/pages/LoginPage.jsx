import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Make sure this is imported
import authService from '../services/authService';

function LoginPage() {
  const navigate = useNavigate(); // Hook for redirection
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const { email, password } = formData;

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const userData = { email, password };

    try {
      await authService.login(userData);
      // On success, navigate to the home page
      navigate('/');
    } catch (error) {
      // Improved error handling
      if (error.response) {
        console.error('Login failed:', error.response.data);
      } else {
        console.error('Login failed: No response from server. Is the backend running?');
      }
    }
  };

  return (
    <div>
      <section>
        <h1>Login</h1>
        <p>Please log in to your account</p>
      </section>

      <section>
        <form onSubmit={onSubmit}>
          <div>
            <input
              type='email'
              id='email'
              name='email'
              value={email}
              placeholder='Enter your email'
              onChange={onChange}
            />
          </div>
          <div>
            <input
              type='password'
              id='password'
              name='password'
              value={password}
              placeholder='Enter password'
              onChange={onChange}
            />
          </div>
          <div>
            <button type='submit'>Submit</button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default LoginPage;