import { useState } from 'react';
import authService from '../services/authService'; // Import the service

function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const { name, email, password } = formData;

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  // Make the onSubmit function async to handle the API call
  const onSubmit = async (e) => {
    e.preventDefault();

    const userData = {
      name,
      email,
      password,
    };

    try {
      // Call the register function from our service
      await authService.register(userData);
      console.log('Registration successful!');
      // We will add a redirect to the login page here later
    } catch (error) {
      // The error message from our backend will be in error.response.data
      console.error('Registration failed:', error.response.data);
    }
  };

  return (
    <div>
      {/* Your form JSX remains the same */}
      <section>
        <h1>Register</h1>
        <p>Please create an account</p>
      </section>

      <section>
        <form onSubmit={onSubmit}>
          <div>
            <input
              type='text'
              id='name'
              name='name'
              value={name}
              placeholder='Enter your name'
              onChange={onChange}
            />
          </div>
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

export default RegisterPage;