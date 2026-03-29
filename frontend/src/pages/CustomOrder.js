import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function CustomOrder() {
  const [formData, setFormData] = useState({ designDescription: '', materials: '', budget: '' });
  const [images, setImages] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { token, user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleImageChange = (e) => setImages(Array.from(e.target.files));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setMessage('You must be logged in to submit a custom order.');
      setTimeout(() => navigate('/login'), 2000);
      return;
    }
    if (!formData.designDescription || !formData.materials || !formData.budget) {
      setMessage('Please fill all required fields');
      return;
    }
    setLoading(true);
    const submitData = new FormData();
    submitData.append('designDescription', formData.designDescription);
    submitData.append('materials', formData.materials);
    submitData.append('budget', formData.budget);
    images.forEach((image) => submitData.append('images', image));

    try {
      await axios.post('http://localhost:5000/api/custom-orders', submitData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' },
      });
      setMessage('Bespoke request submitted successfully! We will contact you soon.');
      setFormData({ designDescription: '', materials: '', budget: '' });
      setImages([]);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Error submitting bespoke request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container flex-center" style={{ minHeight: '80vh', padding: '60px 20px' }}>
      <div className="glass-panel animate-fade-up" style={{ maxWidth: '700px', width: '100%', padding: '40px', borderRadius: '12px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 className="heading-luxury" style={{ fontSize: '36px', letterSpacing: '2px', marginBottom: '16px', color: 'var(--accent-gold)' }}>Bespoke Creations</h2>
          <p className="text-muted" style={{ lineHeight: '1.6' }}>Design your dream piece. Tell us your vision, and our master craftsmen will bring it to life.</p>
        </div>

        {message && (
          <div style={{ padding: '16px 20px', borderRadius: '4px', marginBottom: '30px', borderLeft: message.includes('success') ? '4px solid var(--accent-gold)' : '4px solid #F87171', background: message.includes('success') ? 'rgba(252, 211, 77, 0.1)' : 'rgba(248, 113, 113, 0.1)' }}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)' }}>DESIGN VISION</label>
            <textarea name="designDescription" value={formData.designDescription} onChange={handleChange} className="input-premium" rows="5" placeholder="Describe the style, era, or inspiration behind your piece..." required style={{ resize: 'vertical' }}></textarea>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)' }}>PREFERRED MATERIALS & GEMSTONES</label>
              <input type="text" name="materials" value={formData.materials} onChange={handleChange} className="input-premium" placeholder="e.g., Rose Gold, Sapphire, Diamonds" required />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)' }}>ESTIMATED BUDGET (LKR)</label>
              <input type="number" name="budget" value={formData.budget} onChange={handleChange} className="input-premium" placeholder="e.g., 200000" min="0" required />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: '500', marginBottom: '8px', color: 'var(--text-secondary)' }}>REFERENCE IMAGES (OPTIONAL)</label>
            <div style={{ position: 'relative' }}>
              <input type="file" multiple onChange={handleImageChange} accept="image/*" className="input-premium" style={{ padding: '12px' }} />
            </div>
            {images.length > 0 && <p style={{ fontSize: '12px', marginTop: '8px', color: 'var(--accent-gold)' }}>{images.length} file(s) selected.</p>}
          </div>

          <button type="submit" className="btn-gold" disabled={loading} style={{ width: '100%', padding: '16px', marginTop: '10px', fontSize: '15px' }}>
            {loading ? <span className="spinner"></span> : 'Submit bespoke request'}
          </button>
        </form>
      </div>
    </div>
  );
}