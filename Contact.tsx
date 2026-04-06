import React, { useState } from 'react';
import { Mail, Phone, MapPin, Map } from 'lucide-react';
import { motion } from 'motion/react';
import SEO from './SEO';

export default function Contact() {
  const [formData, setFormData] = useState({
    Name: '',
    Email: '',
    Subject: '',
    Message: ''
  });

  const [errors, setErrors] = useState({
    Name: '',
    Email: '',
    Subject: '',
    Message: ''
  });

  const validateField = (name: string, value: string) => {
    let error = '';
    if (!value.trim()) {
      error = 'This field is required';
    } else if (name === 'Email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      error = 'Please enter a valid email address';
    }
    setErrors(prev => ({ ...prev, [name]: error }));
    return !error;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      validateField(name, value);
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    validateField(name, value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    let isValid = true;
    
    // Validate all fields on submit
    Object.keys(formData).forEach(key => {
      const valid = validateField(key, formData[key as keyof typeof formData]);
      if (!valid) isValid = false;
    });

    if (!isValid) {
      e.preventDefault();
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <SEO 
        title="Contact Us" 
        description="Get in touch with Thaoge Safaris to start planning your luxury mobile safari in the Okavango Delta, Botswana." 
      />
      <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} className="text-center mb-16">
        <h1 className="font-serif text-5xl md:text-6xl text-earth-brown mb-6">Contact Us</h1>
        <p className="text-lg text-earth-brown/80 max-w-2xl mx-auto">We look forward to welcoming you to the Okavango Delta. Get in touch to start planning your safari.</p>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h2 className="font-serif text-3xl mb-8 text-sunset-red">Get in Touch</h2>
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <Mail className="text-golden-candlelight mt-1" />
              <div>
                <h3 className="font-serif text-xl mb-2">Email Us</h3>
                <a href="mailto:bookings@thaogesafaris.com" className="block text-earth-brown/80 hover:text-sunset-red">bookings@thaogesafaris.com</a>
                <a href="mailto:inquiries@thaogesafaris.com" className="block text-earth-brown/80 hover:text-sunset-red">inquiries@thaogesafaris.com</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="text-golden-candlelight mt-1" />
              <div>
                <h3 className="font-serif text-xl mb-2">Call Us</h3>
                <a href="tel:+26771424372" className="block text-earth-brown/80 hover:text-sunset-red">+267 714 243 72</a>
                <a href="tel:+26772828441" className="block text-earth-brown/80 hover:text-sunset-red">+267 728 284 41</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="text-golden-candlelight mt-1" />
              <div>
                <h3 className="font-serif text-xl mb-2">Physical Address</h3>
                <p className="text-earth-brown/80">Lot 37477 Sedie Ward,<br/>Route 10 Road, Maun, Botswana</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Map className="text-golden-candlelight mt-1" />
              <div>
                <h3 className="font-serif text-xl mb-2">Postal Address</h3>
                <p className="text-earth-brown/80">P. O. Box 2376<br/>Maun, Botswana</p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h2 className="font-serif text-3xl mb-8 text-sunset-red">Send an Inquiry</h2>
          <form action="mailto:bookings@thaogesafaris.com" method="POST" encType="text/plain" className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm tracking-widest uppercase mb-2">Name</label>
              <input 
                type="text" 
                name="Name" 
                value={formData.Name}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full bg-transparent border-b py-2 focus:outline-none transition-colors ${errors.Name ? 'border-red-500 focus:border-red-500' : 'border-earth-brown/30 focus:border-sunset-red'}`} 
              />
              {errors.Name && <p className="text-red-500 text-xs mt-1">{errors.Name}</p>}
            </div>
            <div>
              <label className="block text-sm tracking-widest uppercase mb-2">Email</label>
              <input 
                type="email" 
                name="Email" 
                value={formData.Email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full bg-transparent border-b py-2 focus:outline-none transition-colors ${errors.Email ? 'border-red-500 focus:border-red-500' : 'border-earth-brown/30 focus:border-sunset-red'}`} 
              />
              {errors.Email && <p className="text-red-500 text-xs mt-1">{errors.Email}</p>}
            </div>
            <div>
              <label className="block text-sm tracking-widest uppercase mb-2">Subject</label>
              <input 
                type="text" 
                name="Subject" 
                value={formData.Subject}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full bg-transparent border-b py-2 focus:outline-none transition-colors ${errors.Subject ? 'border-red-500 focus:border-red-500' : 'border-earth-brown/30 focus:border-sunset-red'}`} 
              />
              {errors.Subject && <p className="text-red-500 text-xs mt-1">{errors.Subject}</p>}
            </div>
            <div>
              <label className="block text-sm tracking-widest uppercase mb-2">Message</label>
              <textarea 
                name="Message" 
                rows={4} 
                value={formData.Message}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full bg-transparent border-b py-2 focus:outline-none transition-colors resize-none ${errors.Message ? 'border-red-500 focus:border-red-500' : 'border-earth-brown/30 focus:border-sunset-red'}`}
              ></textarea>
              {errors.Message && <p className="text-red-500 text-xs mt-1">{errors.Message}</p>}
            </div>
            <button type="submit" className="bg-earth-brown text-sand-beige px-8 py-3 tracking-widest uppercase text-sm hover:bg-sunset-red transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
