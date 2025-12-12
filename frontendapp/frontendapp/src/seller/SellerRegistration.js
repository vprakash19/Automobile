import React, { useState } from 'react';
import axios from 'axios';
import './seller.css';
import Contact from './../main/Contact';

export default function SellerRegistration() {
  // formData state variable is initialized with all required keys and empty values
  const [formData, setFormData] = useState({
    fullname: '',
    gender: '',
    email: '',
    password: '',
    location: '',
    contact: '',
    companyname: ''   // <-- added companyname
  });

  // message state variable
  const [message, setMessage] = useState('');
  // error state variable
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    // [] is used to access the field that triggered the change event
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:2024/insertseller', formData);
      if (response.status === 200) {
        // Reset all fields to ""
        setFormData({
          fullname: '',
          gender: '',
          email: '',
          password: '',
          location: '',
          contact: '',
          companyname: ''   // <-- reset companyname
        });
      }
      setMessage(response.data);
      setError(''); // clear error
    } catch (error) {
      // Defensive: some errors may not have response.data
      setError(error.response?.data || error.message || 'An error occurred');
      setMessage(''); // clear message
    }
  };

  return (
    <div className='mainbox'>
      <h3 align="center"><u>Seller Registration</u></h3>
      {message ? <h4 align="center">{message}</h4> : <h4 align="center">{error}</h4>}

      <form onSubmit={handleSubmit}>
        <div className='txt_field'>
          <input
            placeholder='Enter Full Name'
            type="text"
            id="fullname"
            value={formData.fullname}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <select id="gender" value={formData.gender} onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className='txt_field'>
          <input
            placeholder='Enter Email'
            type="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className='txt_field'>
          <input
            placeholder='Contact Number'
            type="number"
            id="contact"
            value={formData.contact}
            onChange={handleChange}
            required
          />
        </div>

        <div className='txt_field'>
          <input
            placeholder='Enter Location'
            type="text"
            id="location"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className='txt_field'>
          <input
            placeholder='Enter Company Name'
            type="text"
            id="companyname"
            value={formData.companyname}
            onChange={handleChange}
            required
          />
        </div>

        <div className='txt_field'>
          <input
            placeholder='Enter Password'
            type="password"
            id="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Request to admin</button>
      </form>
    </div>
  );
}
