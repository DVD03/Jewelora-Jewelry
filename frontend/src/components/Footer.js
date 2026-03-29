import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)', padding: '60px 0 20px', marginTop: 'auto' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="nav-brand" style={{ fontSize: '28px', marginBottom: '16px', display: 'inline-block' }}>JEWELORA</div>
          <p className="text-muted" style={{ maxWidth: '500px', margin: '0 auto', fontSize: '14px', lineHeight: '1.6' }}>
            Timeless elegance. Handcrafted in the finest materials to celebrate your unique story.
          </p>
        </div>

        <div className="flex-center" style={{ gap: '60px', flexWrap: 'wrap', marginBottom: '40px', alignItems: 'flex-start' }}>
          <div style={{ textAlign: 'center' }}>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '16px', letterSpacing: '1px', fontSize: '14px' }}>SHOP</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/?category=Necklace" className="text-muted nav-link" style={{ textTransform: 'capitalize', fontSize: '13px' }}>Necklaces</Link>
              <Link to="/?category=Ring" className="text-muted nav-link" style={{ textTransform: 'capitalize', fontSize: '13px' }}>Rings</Link>
              <Link to="/?category=Earring" className="text-muted nav-link" style={{ textTransform: 'capitalize', fontSize: '13px' }}>Earrings</Link>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '16px', letterSpacing: '1px', fontSize: '14px' }}>EXPLORE</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/custom-order" className="text-muted nav-link" style={{ textTransform: 'capitalize', fontSize: '13px' }}>Bespoke</Link>
              <span className="text-muted" style={{ cursor: 'pointer', fontSize: '13px' }}>Collections</span>
              <span className="text-muted" style={{ cursor: 'pointer', fontSize: '13px' }}>Care Guide</span>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '16px', letterSpacing: '1px', fontSize: '14px' }}>SUPPORT</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span className="text-muted" style={{ cursor: 'pointer', fontSize: '13px' }}>Contact Details</span>
              <span className="text-muted" style={{ cursor: 'pointer', fontSize: '13px' }}>Shipping Policy</span>
              <span className="text-muted" style={{ cursor: 'pointer', fontSize: '13px' }}>Returns</span>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px', textAlign: 'center', fontSize: '13px' }} className="text-muted">
          © {new Date().getFullYear()} Jewelora. All rights reserved.
        </div>
      </div>
    </footer>
  );
}