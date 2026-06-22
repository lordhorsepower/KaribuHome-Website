import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';

// ====== ADMIN PASSWORD ======
const ADMIN_PASSWORD = 'karibu2025';

// ====== AMENITIES LIST ======
const AMENITIES_OPTIONS = [
  'WiFi', 'Parking', 'Swimming Pool', 'Gym', 'Security', 
  'Garden', 'Balcony', 'Air Conditioning', 'Furnished', 
  'Water Tank', 'Solar Power', 'Generator', 'CCTV', 
  'Playground', 'Near Road', 'Sea View', 'Mountain View',
  'Pet Friendly', 'Wheelchair Accessible', 'Laundry'
];

// ====== CHATBOT COMPONENT ======
function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: '👋 Karibu! Welcome to KaribuHome.\n\nHabari yako? How can I help you today?\n\nNinaweza kukusaidia vipi leo?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const quickReplies = [
    '🏠 Properties for sale',
    '🔑 Properties for rent',
    '📅 Book a viewing',
    '💰 Price range',
    '📍 Locations',
    '📞 Contact agent'
  ];

  const detectLanguage = (text) => {
    const swahiliWords = ['habari', 'mambo', 'vipi', 'salaam', 'shikamoo', 'asante', 'ahsante', 'tafadhali', 
      'nyumba', 'bei', 'gharama', 'pata', 'taka', 'nataka', 'ninahitaji', 'nahitaji', 'nisaidie',
      'zaidi', 'asubuhi', 'jioni', 'kodi', 'kununua', 'mnada', 'kiwanja', 'kuuza', 'nunua',
      'tembelea', 'miadi', 'eneo', 'maeneo', 'simu', 'wasiliana', 'huduma', 'ukubwa'];
    const lowerText = text.toLowerCase();
    return swahiliWords.some(word => lowerText.includes(word)) ? 'sw' : 'en';
  };

  const handleSend = (text) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const userMsg = { sender: 'user', text: messageText };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const lang = detectLanguage(messageText);
      const botReply = getBotResponse(messageText, lang);
      setMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
      setIsTyping(false);
      
      if (isMinimized) {
        setUnreadCount(prev => prev + 1);
      }
    }, 800);
  };

  const getBotResponse = (msg, lang) => {
    const lowerMsg = msg.toLowerCase();

    if (lang === 'sw') {
      if (lowerMsg.includes('habari') || lowerMsg.includes('mambo') || lowerMsg.includes('vipi') || lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
        return '👋 Habari! Nzuri sana. Karibu KaribuHome! Ninaweza kukusaidia na nini?';
      } else if (lowerMsg.includes('kuuza') || lowerMsg.includes('kununua') || lowerMsg.includes('sale') || lowerMsg.includes('buy')) {
        return '🏠 Tuna nyumba nyingi za kuuza Tanzania! Tembelea ukurasa wetu wa Services kuona orodha zote.';
      } else if (lowerMsg.includes('kodi') || lowerMsg.includes('kukodi') || lowerMsg.includes('rent') || lowerMsg.includes('lease')) {
        return '🔑 Ndiyo, tuna nyumba za kukodi! Angalia ukurasa wa Services, utaona beji ya "For Lease".';
      } else if (lowerMsg.includes('miadi') || lowerMsg.includes('book') || lowerMsg.includes('view')) {
        return '📅 Kupanga miadi ni rahisi! Nenda kwenye ukurasa wa Contact, jaza fomu. Tutakupigia simu ndani ya masaa 24.';
      } else if (lowerMsg.includes('wasiliana') || lowerMsg.includes('simu') || lowerMsg.includes('contact') || lowerMsg.includes('agent')) {
        return '📞 Wasiliana nasi: +255 712 345 678 au karibu@karibuhome.co.tz';
      } else if (lowerMsg.includes('bei') || lowerMsg.includes('gharama') || lowerMsg.includes('price') || lowerMsg.includes('cost')) {
        return '💰 Bei zinaanzia TSh milioni 50. Tembelea Services page kuona bei za sasa.';
      } else if (lowerMsg.includes('eneo') || lowerMsg.includes('maeneo') || lowerMsg.includes('location')) {
        return '📍 Tuna mali Dar es Salaam, Arusha, Zanzibar, Mwanza, na Dodoma.';
      } else if (lowerMsg.includes('asante') || lowerMsg.includes('ahsante') || lowerMsg.includes('thank')) {
        return '😊 Asante sana! Karibu tena.';
      } else {
        return 'Ninaweza kukusaidia na nyumba za kuuza, kukodi, bei, maeneo, na zaidi. Uliza chochote!';
      }
    } else {
      if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
        return '👋 Hello! Welcome to KaribuHome. How can I assist you today?';
      } else if (lowerMsg.includes('sale') || lowerMsg.includes('buy') || lowerMsg.includes('purchase')) {
        return '🏠 We have several properties for sale across Tanzania! Browse our Services page to see all listings.';
      } else if (lowerMsg.includes('rent') || lowerMsg.includes('lease')) {
        return '🔑 Yes, we have properties for lease! Visit our Services page and look for "For Lease" badge.';
      } else if (lowerMsg.includes('book') || lowerMsg.includes('view') || lowerMsg.includes('appointment')) {
        return '📅 Visit our Contact page to book a viewing. Or call: +255 712 345 678.';
      } else if (lowerMsg.includes('contact') || lowerMsg.includes('agent') || lowerMsg.includes('phone')) {
        return '📞 Reach us at +255 712 345 678 or karibu@karibuhome.co.tz';
      } else if (lowerMsg.includes('price') || lowerMsg.includes('cost') || lowerMsg.includes('how much')) {
        return '💰 Prices range from affordable to premium. Browse Services page for current prices.';
      } else if (lowerMsg.includes('location') || lowerMsg.includes('where') || lowerMsg.includes('area')) {
        return '📍 Properties in Dar es Salaam, Arusha, Zanzibar, Mwanza, and Dodoma.';
      } else if (lowerMsg.includes('thank')) {
        return '😊 You\'re welcome! Is there anything else I can help with?';
      } else {
        return 'I\'d love to help! Ask about properties for sale/rent, prices, locations, or booking a viewing.';
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const openChat = () => {
    setIsOpen(true);
    setIsMinimized(false);
    setUnreadCount(0);
  };

  const minimizeChat = (e) => {
    e.stopPropagation();
    setIsMinimized(true);
  };

  const maximizeChat = () => {
    setIsMinimized(false);
    setUnreadCount(0);
  };

  const closeChat = (e) => {
    e.stopPropagation();
    setIsOpen(false);
    setIsMinimized(false);
  };

  return (
    <>
      {!isOpen && (
        <button className="chat-toggle-btn" onClick={openChat} title="Chat with us">
          <i className="fas fa-comment-dots"></i>
          {unreadCount > 0 && <span className="chat-badge">{unreadCount}</span>}
        </button>
      )}

      {isOpen && isMinimized && (
        <div className="chat-minimized-bar" onClick={maximizeChat}>
          <div className="chat-minimized-info">
            <div className="chat-avatar-small">
              <i className="fas fa-headset"></i>
            </div>
            <div>
              <h4>KaribuHome Assistant</h4>
              <span className="chat-status-text">Click to open</span>
            </div>
          </div>
          <div className="chat-minimized-actions">
            {unreadCount > 0 && <span className="chat-unread-badge">{unreadCount}</span>}
            <button className="chat-min-close-btn" onClick={closeChat} title="Close">
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>
      )}

      {isOpen && !isMinimized && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-avatar">
                <i className="fas fa-headset"></i>
              </div>
              <div>
                <h4>KaribuHome Assistant</h4>
                <span className="chat-status">Online</span>
              </div>
            </div>
            <div className="chat-header-btns">
              <button className="chat-hdr-btn" onClick={minimizeChat} title="Minimize">
                <i className="fas fa-minus"></i>
              </button>
              <button className="chat-hdr-btn" onClick={closeChat} title="Close">
                <i className="fas fa-times"></i>
              </button>
            </div>
          </div>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.sender}`}>
                {msg.sender === 'bot' && (
                  <div className="chat-bot-avatar">
                    <i className="fas fa-robot"></i>
                  </div>
                )}
                <div className="chat-bubble">{msg.text}</div>
              </div>
            ))}
            {isTyping && (
              <div className="chat-message bot">
                <div className="chat-bot-avatar"><i className="fas fa-robot"></i></div>
                <div className="chat-bubble typing"><span></span><span></span><span></span></div>
              </div>
            )}
          </div>

          <div className="chat-quick-replies">
            {quickReplies.map((reply, index) => (
              <button key={index} className="quick-reply-btn" onClick={() => handleSend(reply)}>
                {reply}
              </button>
            ))}
          </div>

          <div className="chat-input-area">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type in English or Swahili..."
              className="chat-input"
            />
            <button className="chat-send-btn" onClick={() => handleSend()} disabled={!input.trim()}>
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// ====== ADMIN LOGIN ======
function AdminLogin({ onLogin, onCancel }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onLogin();
      setError('');
    } else {
      setError('Incorrect password. Please try again.');
      setPassword('');
    }
  };

  return (
    <div className="admin-login-overlay">
      <div className="admin-login-card">
        <div className="admin-login-icon"><i className="fas fa-lock"></i></div>
        <h2>Admin Access</h2>
        <p>Enter the admin password to access the property dashboard.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter admin password" autoFocus required />
          </div>
          {error && <div className="login-error">{error}</div>}
          <div className="login-buttons">
            <button type="submit" className="btn-primary"><i className="fas fa-unlock-alt"></i> Unlock Panel</button>
            <button type="button" className="btn-outline" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ====== LIGHTBOX ======
function Lightbox({ property, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = property.images && property.images.length > 0 ? property.images : [property.imageUrl];

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="lightbox-overlay" onClick={(e) => { if (e.target.className === 'lightbox-overlay') onClose(); }}>
      <div className="lightbox-content">
        <button className="lightbox-close" onClick={onClose}><i className="fas fa-times"></i></button>
        <div className="lightbox-image-section">
          {images.length > 0 && images[0] ? (
            <>
              <img src={images[currentIndex]} alt={property.type} className="lightbox-main-img" />
              {images.length > 1 && (
                <>
                  <button className="lightbox-nav prev" onClick={goPrev}><i className="fas fa-chevron-left"></i></button>
                  <button className="lightbox-nav next" onClick={goNext}><i className="fas fa-chevron-right"></i></button>
                  <div className="lightbox-counter">{currentIndex + 1} / {images.length}</div>
                </>
              )}
            </>
          ) : (
            <div className="lightbox-no-image"><i className="fas fa-image"></i><p>No image available</p></div>
          )}
        </div>
        {images.length > 1 && (
          <div className="lightbox-thumbnails">
            {images.map((img, index) => (
              <div key={index} className={`lightbox-thumb ${index === currentIndex ? 'active' : ''}`} onClick={() => setCurrentIndex(index)}>
                <img src={img} alt={`Thumb ${index + 1}`} />
              </div>
            ))}
          </div>
        )}
        <div className="lightbox-details">
          <div className="lightbox-header">
            <span className={`availability-badge lightbox-availability ${property.status === 'Available' ? 'available' : property.status === 'Sold' ? 'sold' : property.status === 'Rented' ? 'rented' : 'available'}`}>
              <i className="fas fa-circle"></i> {property.status || 'Available'}
            </span>
            <span className="badge large">{property.saleLease}</span>
            <h2>{property.type} in {property.location}</h2>
          </div>
          <div className="lightbox-info-grid">
            <div className="lightbox-info-item"><i className="fas fa-tag"></i><div><label>Price</label><p className="highlight">{property.currency === 'TZS' ? 'TSh' : '$'} {property.price}</p></div></div>
            <div className="lightbox-info-item"><i className="fas fa-vector-square"></i><div><label>Size</label><p>{property.size} sqm</p></div></div>
            <div className="lightbox-info-item"><i className="fas fa-building"></i><div><label>Type</label><p>{property.type}</p></div></div>
            <div className="lightbox-info-item"><i className="fas fa-map-marker-alt"></i><div><label>Location</label><p>{property.location}</p></div></div>
          </div>
          {property.amenities && property.amenities.length > 0 && (
            <div className="lightbox-amenities">
              <h3><i className="fas fa-star"></i> Amenities</h3>
              <div className="amenities-tags">
                {property.amenities.map((a, i) => <span key={i} className="amenity-tag"><i className="fas fa-check-circle"></i> {a}</span>)}
              </div>
            </div>
          )}
          <div className="lightbox-owner-section">
            <h3><i className="fas fa-user-circle"></i> Owner Information</h3>
            <div className="lightbox-owner-details">
              <p><strong>Name:</strong> {property.ownerName}</p>
              <p><strong>Phone:</strong> 📞 {property.ownerPhone}</p>
            </div>
          </div>
          <button className="btn-primary lightbox-contact-btn" onClick={() => alert(`Contact ${property.ownerName} at ${property.ownerPhone}`)}>
            <i className="fas fa-phone-alt"></i> Contact Owner
          </button>
        </div>
      </div>
    </div>
  );
}

// ====== IMAGE GALLERY ======
function ImageGallery({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  if (!images || images.length === 0 || (images.length === 1 && !images[0])) {
    return <div className="img-placeholder"><i className="fas fa-image"></i></div>;
  }
  const goNext = (e) => { e.stopPropagation(); setCurrentIndex((prev) => (prev + 1) % images.length); };
  const goPrev = (e) => { e.stopPropagation(); setCurrentIndex((prev) => (prev - 1 + images.length) % images.length); };
  return (
    <div className="gallery-container">
      <img src={images[currentIndex]} alt={`Property ${currentIndex + 1}`} className="gallery-main-img" />
      {images.length > 1 && (
        <>
          <button className="gallery-btn prev" onClick={goPrev}><i className="fas fa-chevron-left"></i></button>
          <button className="gallery-btn next" onClick={goNext}><i className="fas fa-chevron-right"></i></button>
          <div className="gallery-dots">{images.map((_, i) => <span key={i} className={`dot ${i === currentIndex ? 'active' : ''}`} onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }}></span>)}</div>
          <div className="gallery-counter">{currentIndex + 1} / {images.length}</div>
        </>
      )}
    </div>
  );
}

// ====== PAGES ======
function Home() {
  return (
    <>
      <div className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1><i className="fas fa-home"></i> Find Your Perfect Place in Tanzania</h1>
            <p>From modern apartments in Dar es Salaam to serene plots in Arusha — we help you buy or lease with confidence.</p>
            <div className="hero-buttons">
              <Link to="/services" className="btn-primary"><i className="fas fa-search"></i> Explore</Link>
              <Link to="/contact" className="btn-outline">Book Consultation</Link>
            </div>
          </div>
          <div className="hero-image hide-mobile"><i className="fas fa-building"></i></div>
        </div>
      </div>
      <section>
        <h2 className="section-title">Why KaribuHome?</h2>
        <p className="section-sub">Trust, local expertise, and a friendly approach to Tanzanian real estate.</p>
        <div className="grid-3">
          <div className="card"><div className="card-icon"><i className="fas fa-hand-holding-heart"></i></div><h3>Trusted Listings</h3><p>Verified owners & transparent prices in TZS or USD.</p></div>
          <div className="card"><div className="card-icon"><i className="fas fa-map-marker-alt"></i></div><h3>Prime Locations</h3><p>Dar, Zanzibar, Arusha, Mwanza and more.</p></div>
          <div className="card"><div className="card-icon"><i className="fas fa-file-contract"></i></div><h3>Buy or Lease</h3><p>Flexible options for houses, apartments & plots.</p></div>
        </div>
      </section>
    </>
  );
}

// ====== SERVICES PAGE WITH FILTERS ======
function Services({ properties }) {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [filters, setFilters] = useState({
    location: '',
    minPrice: '',
    maxPrice: '',
    amenity: '',
    status: ''
  });
  const [showFilters, setShowFilters] = useState(false);

  // Get unique locations from properties
  const propertyLocations = [...new Set(properties.map(p => p.location))];

  // Apply filters
  const filteredProperties = properties.filter(p => {
    if (filters.location && !p.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (filters.minPrice && Number(p.price) < Number(filters.minPrice)) return false;
    if (filters.maxPrice && Number(p.price) > Number(filters.maxPrice)) return false;
    if (filters.amenity && (!p.amenities || !p.amenities.includes(filters.amenity))) return false;
    if (filters.status === 'available' && p.status !== 'Available') return false;
    if (filters.status === 'sold' && p.status !== 'Sold') return false;
    if (filters.status === 'rented' && p.status !== 'Rented') return false;
    return true;
  });

  const clearFilters = () => {
    setFilters({ location: '', minPrice: '', maxPrice: '', amenity: '', status: '' });
  };

  const hasActiveFilters = filters.location || filters.minPrice || filters.maxPrice || filters.amenity || filters.status;

  return (
    <section>
      <h2 className="section-title">Our Properties</h2>
      <p className="section-sub">Browse houses, apartments, and plots for sale or lease across Tanzania. <strong>Click on any card to view details.</strong></p>
      
      {/* Filter Controls */}
      <div className="filter-container">
        <button 
          className={`filter-toggle-btn ${hasActiveFilters ? 'active' : ''}`}
          onClick={() => setShowFilters(!showFilters)}
        >
          <i className="fas fa-filter"></i> Filters
          {hasActiveFilters && <span className="filter-count">Active</span>}
        </button>
        {hasActiveFilters && (
          <button className="filter-clear-btn" onClick={clearFilters}>
            <i className="fas fa-times"></i> Clear All
          </button>
        )}
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="filter-panel">
          <div className="filter-grid">
            <div className="filter-group">
              <label><i className="fas fa-map-marker-alt"></i> Location</label>
              <select value={filters.location} onChange={(e) => setFilters({...filters, location: e.target.value})}>
                <option value="">All Locations</option>
                {propertyLocations.map((loc, i) => <option key={i} value={loc}>{loc}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <label><i className="fas fa-tag"></i> Min Price</label>
              <input type="number" placeholder="Min price" value={filters.minPrice} onChange={(e) => setFilters({...filters, minPrice: e.target.value})} />
            </div>
            <div className="filter-group">
              <label><i className="fas fa-tag"></i> Max Price</label>
              <input type="number" placeholder="Max price" value={filters.maxPrice} onChange={(e) => setFilters({...filters, maxPrice: e.target.value})} />
            </div>
            <div className="filter-group">
              <label><i className="fas fa-star"></i> Amenity</label>
              <select value={filters.amenity} onChange={(e) => setFilters({...filters, amenity: e.target.value})}>
                <option value="">All Amenities</option>
                {AMENITIES_OPTIONS.map((a, i) => <option key={i} value={a}>{a}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <label><i className="fas fa-circle"></i> Status</label>
              <select value={filters.status} onChange={(e) => setFilters({...filters, status: e.target.value})}>
                <option value="">All Properties</option>
                <option value="available">🟢 Available</option>
                <option value="sold">🔴 Sold</option>
                <option value="rented">🟠 Rented</option>
              </select>
            </div>
          </div>
          <p className="filter-results">
            Showing <strong>{filteredProperties.length}</strong> of <strong>{properties.length}</strong> properties
          </p>
        </div>
      )}

      {/* Property Grid */}
      <div className="property-grid">
        {filteredProperties.length === 0 ? (
          <p className="empty-msg">
            {properties.length === 0 ? 'No properties yet. Use the Panel to add listings.' : 'No properties match your filters. Try adjusting your search.'}
          </p>
        ) : (
          filteredProperties.map(p => (
            <div key={p.id} className="property-card clickable" onClick={() => setSelectedProperty(p)} title="Click to view details">
              {/* Availability Badge */}
              <div className={`availability-badge ${p.status === 'Available' ? 'available' : p.status === 'Sold' ? 'sold' : p.status === 'Rented' ? 'rented' : 'available'}`}>
                <i className="fas fa-circle"></i> {p.status || 'Available'}
              </div>
              
              <ImageGallery images={p.images && p.images.length > 0 ? p.images : [p.imageUrl]} />
              <span className="badge">{p.saleLease}</span>
              <h4>{p.type} · {p.location}</h4>
              <p><strong>{p.currency === 'TZS' ? 'TSh' : '$'} {p.price}</strong> | {p.size} sqm</p>
              <p className="owner"><i className="fas fa-user"></i> {p.ownerName} · 📞 {p.ownerPhone}</p>
              {p.amenities && p.amenities.length > 0 && (
                <div className="card-amenities">
                  {p.amenities.slice(0, 4).map((a, i) => <span key={i} className="mini-amenity">{a}</span>)}
                  {p.amenities.length > 4 && <span className="mini-amenity more">+{p.amenities.length - 4} more</span>}
                </div>
              )}
              {p.images && p.images.length > 1 && <p className="photo-count"><i className="fas fa-images"></i> {p.images.length} photos</p>}
              <div className="click-hint"><i className="fas fa-expand"></i> Click to view</div>
            </div>
          ))
        )}
      </div>

      {selectedProperty && <Lightbox property={selectedProperty} onClose={() => setSelectedProperty(null)} />}
    </section>
  );
}

function About() {
  return (
    <section className="about-section">
      <h2 className="section-title">About KaribuHome</h2>
      <p className="about-text">Karibu means "welcome" in Swahili — and that's exactly how we treat every client. With deep roots in Tanzania, we connect families and investors to trusted properties.</p>
      <div className="about-cards">
        <div className="about-card"><i className="fas fa-bullseye about-icon"></i><h3>Mission</h3><p>Safe, simple, and enjoyable property transactions in Tanzania.</p></div>
        <div className="about-card"><i className="fas fa-eye about-icon"></i><h3>Vision</h3><p>Be the most trusted real estate partner in East Africa.</p></div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="contact-section">
      <h2 className="section-title">Get in Touch</h2>
      <p className="section-sub">Book a consultation or ask us anything.</p>
      {sent && <div className="success-msg"><i className="fas fa-check-circle"></i> Asante! Your request has been received.</div>}
      <form className="contact-form" onSubmit={e => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3000); }}>
        <div className="form-row">
          <div className="form-group"><label>Full Name</label><input type="text" required /></div>
          <div className="form-group"><label>Email</label><input type="email" required /></div>
        </div>
        <div className="form-group"><label>Phone</label><input type="tel" /></div>
        <div className="form-group"><label>Message</label><textarea rows="3"></textarea></div>
        <button type="submit" className="btn-primary" style={{width:'100%',justifyContent:'center'}}><i className="fas fa-paper-plane"></i> Send</button>
      </form>
      <div className="contact-info">
        <div><i className="fas fa-phone-alt"></i> +255 712 345 678</div>
        <div><i className="fas fa-envelope"></i> karibu@karibuhome.co.tz</div>
      </div>
    </section>
  );
}

// ====== DASHBOARD ======
function Dashboard({ addProperty, properties, deleteProperty, onLogout }) {
  const [form, setForm] = useState({ 
    type:'House', location:'', saleLease:'For Sale', price:'', 
    currency:'TZS', size:'', ownerName:'', ownerPhone:'', 
    images: [], imageUrl: '', amenities: [], status: 'Available' 
  });

  const toggleAmenity = (amenity) => {
    if (form.amenities.includes(amenity)) {
      setForm({...form, amenities: form.amenities.filter(a => a !== amenity)});
    } else {
      setForm({...form, amenities: [...form.amenities, amenity]});
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.location || !form.price || !form.ownerName || !form.ownerPhone) { 
      alert('Please fill all required fields (*)'); 
      return; 
    }
    const allImages = [...form.images, form.imageUrl].filter(img => img && img.trim() !== '');
    addProperty({...form, id: Date.now(), images: allImages, imageUrl: allImages[0] || ''});
    setForm({ 
      type:'House', location:'', saleLease:'For Sale', price:'', 
      currency:'TZS', size:'', ownerName:'', ownerPhone:'', 
      images: [], imageUrl: '', amenities: [], status: 'Available' 
    });
  };

  const handleMultipleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const readers = files.map(file => new Promise((resolve) => { 
      const reader = new FileReader(); 
      reader.onload = (ev) => resolve(ev.target.result); 
      reader.readAsDataURL(file); 
    }));
    Promise.all(readers).then(results => { 
      setForm({...form, images: [...form.images, ...results]}); 
    });
  };

  const removeImage = (index) => { 
    setForm({...form, images: form.images.filter((_, i) => i !== index)}); 
  };

  const handleDelete = (id) => { 
    if (window.confirm('Are you sure you want to delete this property?')) { 
      deleteProperty(id); 
    } 
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2><i className="fas fa-tachometer-alt"></i> Property Dashboard</h2>
        <button className="logout-btn" onClick={onLogout}><i className="fas fa-sign-out-alt"></i> Close & Lock</button>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Type</label>
            <select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
              <option>House</option><option>Apartment</option><option>Plot</option>
            </select>
          </div>
          <div className="form-group">
            <label>Location *</label>
            <input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="e.g., Masaki, Dar es Salaam" required />
          </div>
          <div className="form-group">
            <label>Sale / Lease</label>
            <select value={form.saleLease} onChange={e=>setForm({...form,saleLease:e.target.value})}>
              <option>For Sale</option><option>For Lease</option>
            </select>
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Price *</label>
            <input type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} placeholder="Amount" required />
          </div>
          <div className="form-group">
            <label>Currency</label>
            <select value={form.currency} onChange={e=>setForm({...form,currency:e.target.value})}>
              <option>TZS</option><option>USD</option>
            </select>
          </div>
          <div className="form-group">
            <label>Size (sqm)</label>
            <input value={form.size} onChange={e=>setForm({...form,size:e.target.value})} placeholder="e.g., 250" required />
          </div>
        </div>
        
        {/* Status Field */}
        <div className="form-row">
          <div className="form-group">
            <label>Status</label>
            <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}>
              <option value="Available">🟢 Available</option>
              <option value="Sold">🔴 Sold</option>
              <option value="Rented">🟠 Rented</option>
            </select>
          </div>
          <div className="form-group">
            <label>Owner Name *</label>
            <input value={form.ownerName} onChange={e=>setForm({...form,ownerName:e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Owner Phone *</label>
            <input type="tel" value={form.ownerPhone} onChange={e=>setForm({...form,ownerPhone:e.target.value})} placeholder="+255..." required />
          </div>
        </div>

        <div className="form-group">
          <label>Amenities <span style={{fontWeight:'normal',color:'#888',fontSize:'0.85rem'}}>(Click to select multiple)</span></label>
          <div className="amenities-grid">
            {AMENITIES_OPTIONS.map(amenity => (
              <div key={amenity} className={`amenity-option ${form.amenities.includes(amenity) ? 'selected' : ''}`} onClick={() => toggleAmenity(amenity)}>
                <i className={`fas fa-${form.amenities.includes(amenity) ? 'check-square' : 'square'}`}></i> {amenity}
              </div>
            ))}
          </div>
          {form.amenities.length > 0 && (
            <p style={{marginTop:8,fontSize:'0.85rem',color:'var(--green)'}}>
              <strong>{form.amenities.length}</strong> amenit{form.amenities.length === 1 ? 'y' : 'ies'} selected
            </p>
          )}
        </div>

        <div className="form-group">
          <label>Upload Multiple Pictures</label>
          <div className="upload-box" onClick={()=>document.getElementById('multiFileInput').click()}>
            <i className="fas fa-cloud-upload-alt"></i> Click to upload multiple images
          </div>
          <input id="multiFileInput" type="file" accept="image/*" multiple onChange={handleMultipleImageUpload} style={{display:'none'}} />
          {form.images.length > 0 && (
            <div className="image-preview-grid">
              {form.images.map((img, index) => (
                <div key={index} className="image-preview-item">
                  <img src={img} alt={`Upload ${index + 1}`} />
                  <button type="button" className="remove-img-btn" onClick={() => removeImage(index)}>
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              ))}
            </div>
          )}
          <input value={form.imageUrl} onChange={e=>setForm({...form,imageUrl:e.target.value})} placeholder="Or paste an image URL" style={{marginTop:8,width:'100%',padding:10,borderRadius:8,border:'1px solid #ddd'}} />
        </div>

        <button type="submit" className="btn-primary">
          <i className="fas fa-plus-circle"></i> Add Property
        </button>
      </form>

      <h3 style={{margin:'30px 0 12px'}}>Current Listings ({properties.length})</h3>
      <div className="property-grid">
        {properties.length === 0 ? (
          <p className="empty-msg">No properties added yet.</p>
        ) : (
          properties.map(p => (
            <div key={p.id} className="property-card" style={{position:'relative'}}>
              <button onClick={() => handleDelete(p.id)} className="delete-btn" title="Delete">
                <i className="fas fa-trash-alt"></i>
              </button>
              <div className={`availability-badge ${p.status === 'Available' ? 'available' : p.status === 'Sold' ? 'sold' : p.status === 'Rented' ? 'rented' : 'available'}`}>
                <i className="fas fa-circle"></i> {p.status || 'Available'}
              </div>
              <ImageGallery images={p.images && p.images.length > 0 ? p.images : [p.imageUrl]} />
              <span className="badge">{p.saleLease}</span>
              <h4>{p.type} · {p.location}</h4>
              <p><strong>{p.currency === 'TZS' ? 'TSh' : '$'} {p.price}</strong> | {p.size} sqm</p>
              <p className="owner"><i className="fas fa-user"></i> {p.ownerName} · 📞 {p.ownerPhone}</p>
              {p.amenities && p.amenities.length > 0 && (
                <div className="card-amenities">
                  {p.amenities.slice(0, 3).map((a, i) => <span key={i} className="mini-amenity">{a}</span>)}
                  {p.amenities.length > 3 && <span className="mini-amenity more">+{p.amenities.length - 3}</span>}
                </div>
              )}
              {p.images && p.images.length > 1 && <p className="photo-count"><i className="fas fa-images"></i> {p.images.length} photos</p>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ====== NAV LINK ======
function NavLink({ to, children }) {
  const location = useLocation();
  return <Link to={to} className={location.pathname === to ? 'nav-link active' : 'nav-link'}>{children}</Link>;
}

// ====== MAIN APP ======
function App() {
  const [properties, setProperties] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const addProperty = (p) => setProperties([...properties, p]);
  const deleteProperty = (id) => setProperties(properties.filter(p => p.id !== id));
  const handlePanelClick = () => { if (isAuthenticated) { setIsAuthenticated(false); } else { setShowLogin(true); } };
  const handleLogin = () => { setIsAuthenticated(true); setShowLogin(false); };
  const handleLogout = () => { setIsAuthenticated(false); setShowLogin(false); };

  return (
    <BrowserRouter>
      <header className="header">
        <div className="container nav-bar">
          <Link to="/" className="logo">
            <img src="/logo.png" alt="KaribuHome Logo" className="logo-img" />
            <div className="logo-text">KaribuHome<span>Tanzania</span></div>
          </Link>
          <nav className="nav-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <button className="dashboard-btn" onClick={handlePanelClick}>
              <i className={`fas fa-${isAuthenticated ? 'lock-open' : 'lock'}`}></i> 
              {isAuthenticated ? ' Admin Panel' : ' Admin'}
            </button>
          </nav>
        </div>
      </header>

      {showLogin && !isAuthenticated && <AdminLogin onLogin={handleLogin} onCancel={() => setShowLogin(false)} />}
      {isAuthenticated && <div className="container"><Dashboard addProperty={addProperty} properties={properties} deleteProperty={deleteProperty} onLogout={handleLogout} /></div>}

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services properties={properties} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">
          <p><strong>KaribuHome</strong> — Your trusted partner in Tanzanian real estate. 🌍</p>
          <p style={{fontSize:'0.85rem',marginTop:6}}>© 2025 KaribuHome. All rights reserved.</p>
        </div>
      </footer>

      <ChatBot />
    </BrowserRouter>
  );
}

export default App;