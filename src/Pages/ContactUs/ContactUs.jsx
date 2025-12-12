import React, { useState } from 'react';
import './ContactUs.css';
import Navbar from '../../Component/Navbar/Navbar';
import Footer from '../../Component/Footer/Footer';
import Banner1 from '../../Component/Body/Banner1';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '', // ✅ Added missing subject field
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSuccessMessage('');
    setErrorMessage('');

    const form = new FormData();
    form.append('name', formData.name);
    form.append('phone', formData.phone);
    form.append('email', formData.email);
    form.append('subject', formData.subject); // ✅ Added subject
    form.append('message', formData.message);

    try {
      const response = await fetch(
        'https://script.google.com/macros/s/AKfycbyqMdR8GE6gc33tW9o7-PObvYZ3DsB-ickiRy4x_C-mm0hzR7yggaPvsCErr9LhlrTWVg/exec',
        {
          method: 'POST',
          body: form,
        }
      );

      if (response.ok) {
        setSuccessMessage('Message sent successfully!');
        setFormData({
          name: '',
          phone: '',
          email: '',
          subject: '', // ✅ Reset subject field
          message: ''
        });
      } else {
        const errorText = await response.text();
        setErrorMessage(`Error: ${response.status} - ${errorText}`);
      }
    } catch (err) {
      setErrorMessage('Error submitting the form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
    <Banner1 pageTitle="Contact Us"
    breadcrumbs={[
      { label: "Home", link: "/" },
      { label: "Contact Us", link: "/ContactUs" },
  
    ]} />
      
      
      <div className="contact-container">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p> Have a project ? Reach out, and let’s make it happen.</p>
          <ul>
            <li>
              <i className="bi bi-geo-alt-fill"></i> 
              <a href="https://www.google.com/maps?q=25.245695,55.311916" >Nanoway Security Equipment Installation LLC, POBOX 296360, Office G 09, AL GURG BUILDING, AL KARAMA, DUBAI</a>
            </li>
            <li>
              <i className="bi bi-phone-fill"></i> 
              <a href="tel:+971547313718">+971 54 7313718</a>
            </li>
            <li>
              <i className="bi bi-envelope-fill"></i> 
              <a href="mailto:sales@nanowaysecurity.com">sales@nanowaysecurity.com</a>
            </li>
          </ul>
        </div>

        <div className="contact-card">
          <h2>Contact Us</h2>
          <form onSubmit={handleSubmit}>
            <div className="input-row">
              <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
              <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="input-row">
              <input type="text" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} required />
              <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
            </div>
            <textarea name="message" placeholder="Message" value={formData.message} onChange={handleChange} required></textarea>
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
          {successMessage && <p className="status-message success">{successMessage}</p>} {/* ✅ Fixed status message */}
          {errorMessage && <p className="status-message error">{errorMessage}</p>} {/* ✅ Fixed error message */}
        </div>
      </div>
      <div className="map-container">
  <iframe
    title="Company Location"
    src="https://www.google.com/maps?q=25.245695,55.311916&output=embed"
    width="100%"
    height="400"
    style={{ border: 0, borderRadius: '10px', boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)' }}
    allowFullScreen
    
  ></iframe>
</div>

    </>
  );
};

export default ContactUs;
