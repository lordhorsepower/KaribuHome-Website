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

// ====== SERVICE CATEGORIES ======
const SERVICE_CATEGORIES = [
  { id: 'fundi', name: 'Fundi Services', icon: 'fa-tools', description: 'Electricians, Carpenters, Painters & Craftsmen' },
  { id: 'cleaners', name: 'Cleaning Services', icon: 'fa-broom', description: 'Professional House & Apartment Cleaners' },
  { id: 'moving', name: 'Moving Services', icon: 'fa-truck-moving', description: 'Professional Movers & Transport' },
  { id: 'hire', name: 'Special Hire', icon: 'fa-car', description: 'Car Rental & Vehicle Hire Services' }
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
    '🔧 Fundi services',
    '🧹 Cleaning services',
    '📦 Moving services',
    '🚗 Car hire'
  ];

  const detectLanguage = (text) => {
    const swahiliWords = ['habari', 'mambo', 'vipi', 'asante', 'ahsante', 'tafadhali', 
      'nyumba', 'bei', 'gharama', 'nataka', 'ninahitaji', 'nahitaji', 'nisaidie',
      'kodi', 'kununua', 'kuuza', 'nunua', 'eneo', 'maeneo', 'simu', 'wasiliana'];
    const lowerText = text.toLowerCase();
    return swahiliWords.some(word => lowerText.includes(word)) ? 'sw' : 'en';
  };

  const handleSend = (text) => {
    const messageText = text || input;
    if (!messageText.trim()) return;
    setMessages(prev => [...prev, { sender: 'user', text: messageText }]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      const lang = detectLanguage(messageText);
      const botReply = getBotResponse(messageText, lang);
      setMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
      setIsTyping(false);
      if (isMinimized) setUnreadCount(prev => prev + 1);
    }, 800);
  };

  const getBotResponse = (msg, lang) => {
    const lowerMsg = msg.toLowerCase();
    if (lang === 'sw') {
      if (lowerMsg.includes('habari') || lowerMsg.includes('mambo') || lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
        return '👋 Habari! Karibu KaribuHome! Ninaweza kukusaidia na nyumba, fundi, usafi, au kukodisha gari.';
      } else if (lowerMsg.includes('fundi') || lowerMsg.includes('umeme') || lowerMsg.includes('useremala')) {
        return '🔧 Tuna mafundi wa umeme, useremala, uchoraji na zaidi! Tembelea Services page yetu.';
      } else if (lowerMsg.includes('safi') || lowerMsg.includes('usafi') || lowerMsg.includes('clean')) {
        return '🧹 Tunawasafishaji wa nyumba na ofisi! Tembelea Services page.';
      } else if (lowerMsg.includes('kuhamisha') || lowerMsg.includes('moving') || lowerMsg.includes('move')) {
        return '📦 Tunawasaidia kuhama! Tembelea Services page kwa maelezo.';
      } else if (lowerMsg.includes('gari') || lowerMsg.includes('kukodisha') || lowerMsg.includes('hire')) {
        return '🚗 Tunakodisha magari! Tembelea Services page yetu.';
      } else { return 'Ninaweza kukusaidia na nyumba, mafundi, wasafishaji, au kukodisha gari. Uliza chochote!'; }
    } else {
      if (lowerMsg.includes('fundi') || lowerMsg.includes('electrician') || lowerMsg.includes('carpenter')) {
        return '🔧 We have skilled fundis - electricians, carpenters, painters & more! Visit our Services page.';
      } else if (lowerMsg.includes('clean') || lowerMsg.includes('cleaning')) {
        return '🧹 Professional cleaners for homes & apartments! Check our Services page.';
      } else if (lowerMsg.includes('moving') || lowerMsg.includes('move')) {
        return '📦 Need help moving? We have professional movers! Visit Services page.';
      } else if (lowerMsg.includes('car') || lowerMsg.includes('hire') || lowerMsg.includes('rent')) {
        return '🚗 Car rental services available! Check Special Hire on our Services page.';
      } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
        return '👋 Hello! I can help with properties, fundi services, cleaning, moving, or car hire.';
      } else { return 'Ask me about properties, fundi services, cleaning, moving, or car hire!'; }
    }
  };

  const openChat = () => { setIsOpen(true); setIsMinimized(false); setUnreadCount(0); };
  const minimizeChat = (e) => { e.stopPropagation(); setIsMinimized(true); };
  const maximizeChat = () => { setIsMinimized(false); setUnreadCount(0); };
  const closeChat = (e) => { e.stopPropagation(); setIsOpen(false); setIsMinimized(false); };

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
            <div className="chat-avatar-small"><i className="fas fa-headset"></i></div>
            <div><h4>KaribuHome Assistant</h4><span className="chat-status-text">Click to open</span></div>
          </div>
          <div className="chat-minimized-actions">
            {unreadCount > 0 && <span className="chat-unread-badge">{unreadCount}</span>}
            <button className="chat-min-close-btn" onClick={closeChat}><i className="fas fa-times"></i></button>
          </div>
        </div>
      )}
      {isOpen && !isMinimized && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-avatar"><i className="fas fa-headset"></i></div>
              <div><h4>KaribuHome Assistant</h4><span className="chat-status">Online</span></div>
            </div>
            <div className="chat-header-btns">
              <button className="chat-hdr-btn" onClick={minimizeChat}><i className="fas fa-minus"></i></button>
              <button className="chat-hdr-btn" onClick={closeChat}><i className="fas fa-times"></i></button>
            </div>
          </div>
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-message ${msg.sender}`}>
                {msg.sender === 'bot' && <div className="chat-bot-avatar"><i className="fas fa-robot"></i></div>}
                <div className="chat-bubble">{msg.text}</div>
              </div>
            ))}
            {isTyping && <div className="chat-message bot"><div className="chat-bot-avatar"><i className="fas fa-robot"></i></div><div className="chat-bubble typing"><span></span><span></span><span></span></div></div>}
          </div>
          <div className="chat-quick-replies">
            {quickReplies.map((r, i) => <button key={i} className="quick-reply-btn" onClick={() => handleSend(r)}>{r}</button>)}
          </div>
          <div className="chat-input-area">
            <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => { if (e.key === 'Enter') handleSend(); }} placeholder="Type in English or Swahili..." className="chat-input" />
            <button className="chat-send-btn" onClick={() => handleSend()} disabled={!input.trim()}><i className="fas fa-paper-plane"></i></button>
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
        <p>Enter the admin password to access the dashboard.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter admin password" autoFocus required />
          </div>
          {error && <div className="login-error">{error}</div>}
          <div className="login-buttons">
            <button type="submit" className="btn-primary"><i className="fas fa-unlock-alt"></i> Unlock</button>
            <button type="button" className="btn-outline" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ====== IMAGE GALLERY ======
function ImageGallery({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  if (!images || images.length === 0 || (images.length === 1 && !images[0])) return <div className="img-placeholder"><i className="fas fa-image"></i></div>;
  return (
    <div className="gallery-container">
      <img src={images[currentIndex]} alt="Property" className="gallery-main-img" />
      {images.length > 1 && (
        <>
          <button className="gallery-btn prev" onClick={e => { e.stopPropagation(); setCurrentIndex(p => (p - 1 + images.length) % images.length); }}><i className="fas fa-chevron-left"></i></button>
          <button className="gallery-btn next" onClick={e => { e.stopPropagation(); setCurrentIndex(p => (p + 1) % images.length); }}><i className="fas fa-chevron-right"></i></button>
          <div className="gallery-counter">{currentIndex + 1}/{images.length}</div>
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
            <p>From modern apartments to professional services — we help you buy, lease, and settle with confidence.</p>
            <div className="hero-buttons">
              <Link to="/services" className="btn-primary"><i className="fas fa-search"></i> Explore Services</Link>
              <Link to="/contact" className="btn-outline">Book Consultation</Link>
            </div>
          </div>
          <div className="hero-image hide-mobile"><i className="fas fa-building"></i></div>
        </div>
      </div>
      <section>
        <h2 className="section-title">Why KaribuHome?</h2>
        <p className="section-sub">Trust, local expertise, and a friendly approach to Tanzanian real estate and services.</p>
        <div className="grid-4">
          <div className="card"><div className="card-icon"><i className="fas fa-home"></i></div><h3>Properties</h3><p>Buy or lease houses, apartments & plots.</p></div>
          <div className="card"><div className="card-icon"><i className="fas fa-tools"></i></div><h3>Fundi Services</h3><p>Electricians, carpenters & craftsmen.</p></div>
          <div className="card"><div className="card-icon"><i className="fas fa-broom"></i></div><h3>Cleaning</h3><p>Professional house & apartment cleaners.</p></div>
          <div className="card"><div className="card-icon"><i className="fas fa-truck-moving"></i></div><h3>Moving</h3><p>Safe & reliable moving services.</p></div>
          <div className="card"><div className="card-icon"><i className="fas fa-car"></i></div><h3>Car Hire</h3><p>Rent vehicles for any occasion.</p></div>
        </div>
      </section>
    </>
  );
}

// ====== SERVICES HUB PAGE ======
function ServicesHub({ properties, serviceProfiles }) {
  const [activeTab, setActiveTab] = useState('properties');

  const getProfilesByCategory = (category) => {
    return serviceProfiles.filter(p => p.category === category);
  };

  return (
    <section>
      <h2 className="section-title">Our Services</h2>
      <p className="section-sub">Everything you need for your home — all in one place.</p>
      
      {/* Service Category Tabs */}
      <div className="service-tabs">
        <button className={`service-tab ${activeTab === 'properties' ? 'active' : ''}`} onClick={() => setActiveTab('properties')}>
          <i className="fas fa-home"></i> Properties
        </button>
        <button className={`service-tab ${activeTab === 'fundi' ? 'active' : ''}`} onClick={() => setActiveTab('fundi')}>
          <i className="fas fa-tools"></i> Fundi Services
        </button>
        <button className={`service-tab ${activeTab === 'cleaners' ? 'active' : ''}`} onClick={() => setActiveTab('cleaners')}>
          <i className="fas fa-broom"></i> Cleaners
        </button>
        <button className={`service-tab ${activeTab === 'moving' ? 'active' : ''}`} onClick={() => setActiveTab('moving')}>
          <i className="fas fa-truck-moving"></i> Moving
        </button>
        <button className={`service-tab ${activeTab === 'hire' ? 'active' : ''}`} onClick={() => setActiveTab('hire')}>
          <i className="fas fa-car"></i> Special Hire
        </button>
      </div>

      {/* Properties Tab */}
      {activeTab === 'properties' && <PropertiesTab properties={properties} />}

      {/* Fundi Services Tab */}
      {activeTab === 'fundi' && <ServiceProfilesTab profiles={getProfilesByCategory('fundi')} categoryName="Fundi Services" icon="fa-tools" />}

      {/* Cleaners Tab */}
      {activeTab === 'cleaners' && <ServiceProfilesTab profiles={getProfilesByCategory('cleaners')} categoryName="Cleaning Services" icon="fa-broom" />}

      {/* Moving Tab */}
      {activeTab === 'moving' && <ServiceProfilesTab profiles={getProfilesByCategory('moving')} categoryName="Moving Services" icon="fa-truck-moving" />}

      {/* Special Hire Tab */}
      {activeTab === 'hire' && <ServiceProfilesTab profiles={getProfilesByCategory('hire')} categoryName="Special Hire" icon="fa-car" />}
    </section>
  );
}

// ====== PROPERTIES TAB ======
function PropertiesTab({ properties }) {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [filters, setFilters] = useState({ location: '', minPrice: '', maxPrice: '', amenity: '', status: '' });
  const [showFilters, setShowFilters] = useState(false);

  const propertyLocations = [...new Set(properties.map(p => p.location))];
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

  const hasActiveFilters = filters.location || filters.minPrice || filters.maxPrice || filters.amenity || filters.status;

  return (
    <div>
      <div className="filter-container">
        <button className={`filter-toggle-btn ${hasActiveFilters ? 'active' : ''}`} onClick={() => setShowFilters(!showFilters)}>
          <i className="fas fa-filter"></i> Filters {hasActiveFilters && <span className="filter-count">Active</span>}
        </button>
        {hasActiveFilters && <button className="filter-clear-btn" onClick={() => setFilters({ location: '', minPrice: '', maxPrice: '', amenity: '', status: '' })}><i className="fas fa-times"></i> Clear</button>}
      </div>
      {showFilters && (
        <div className="filter-panel">
          <div className="filter-grid">
            <div className="filter-group"><label><i className="fas fa-map-marker-alt"></i> Location</label><select value={filters.location} onChange={e => setFilters({...filters, location: e.target.value})}><option value="">All</option>{propertyLocations.map((l,i) => <option key={i} value={l}>{l}</option>)}</select></div>
            <div className="filter-group"><label><i className="fas fa-tag"></i> Min Price</label><input type="number" placeholder="Min" value={filters.minPrice} onChange={e => setFilters({...filters, minPrice: e.target.value})} /></div>
            <div className="filter-group"><label><i className="fas fa-tag"></i> Max Price</label><input type="number" placeholder="Max" value={filters.maxPrice} onChange={e => setFilters({...filters, maxPrice: e.target.value})} /></div>
            <div className="filter-group"><label><i className="fas fa-star"></i> Amenity</label><select value={filters.amenity} onChange={e => setFilters({...filters, amenity: e.target.value})}><option value="">All</option>{AMENITIES_OPTIONS.map((a,i) => <option key={i} value={a}>{a}</option>)}</select></div>
            <div className="filter-group"><label><i className="fas fa-circle"></i> Status</label><select value={filters.status} onChange={e => setFilters({...filters, status: e.target.value})}><option value="">All</option><option value="available">🟢 Available</option><option value="sold">🔴 Sold</option><option value="rented">🟠 Rented</option></select></div>
          </div>
        </div>
      )}
      <div className="property-grid">
        {filteredProperties.length === 0 ? <p className="empty-msg">No properties found.</p> : filteredProperties.map(p => (
          <div key={p.id} className="property-card clickable" onClick={() => setSelectedProperty(p)}>
            <div className={`availability-badge ${p.status === 'Available' ? 'available' : p.status === 'Sold' ? 'sold' : 'rented'}`}><i className="fas fa-circle"></i> {p.status || 'Available'}</div>
            <ImageGallery images={p.images?.length > 0 ? p.images : [p.imageUrl]} />
            <span className="badge">{p.saleLease}</span>
            <h4>{p.type} · {p.location}</h4>
            <p><strong>{p.currency === 'TZS' ? 'TSh' : '$'} {p.price}</strong> | {p.size} sqm</p>
            <p className="owner"><i className="fas fa-user"></i> {p.ownerName} · 📞 {p.ownerPhone}</p>
            {p.amenities?.length > 0 && <div className="card-amenities">{p.amenities.slice(0,4).map((a,i) => <span key={i} className="mini-amenity">{a}</span>)}{p.amenities.length > 4 && <span className="mini-amenity more">+{p.amenities.length-4}</span>}</div>}
            <div className="click-hint"><i className="fas fa-expand"></i> Click to view</div>
          </div>
        ))}
      </div>
      {selectedProperty && <Lightbox property={selectedProperty} onClose={() => setSelectedProperty(null)} />}
    </div>
  );
}

// ====== LIGHTBOX ======
function Lightbox({ property, onClose }) {
  const [ci, setCi] = useState(0);
  const images = property.images?.length > 0 ? property.images : [property.imageUrl];
  return (
    <div className="lightbox-overlay" onClick={e => { if (e.target.className === 'lightbox-overlay') onClose(); }}>
      <div className="lightbox-content">
        <button className="lightbox-close" onClick={onClose}><i className="fas fa-times"></i></button>
        <div className="lightbox-image-section">
          {images[0] ? <><img src={images[ci]} alt="" className="lightbox-main-img" />{images.length>1&&<><button className="lightbox-nav prev" onClick={()=>setCi(p=>(p-1+images.length)%images.length)}><i className="fas fa-chevron-left"></i></button><button className="lightbox-nav next" onClick={()=>setCi(p=>(p+1)%images.length)}><i className="fas fa-chevron-right"></i></button><div className="lightbox-counter">{ci+1}/{images.length}</div></>}</> : <div className="lightbox-no-image"><i className="fas fa-image"></i></div>}
        </div>
        <div className="lightbox-details">
          <span className={`availability-badge lightbox-availability ${property.status==='Available'?'available':property.status==='Sold'?'sold':'rented'}`}><i className="fas fa-circle"></i> {property.status||'Available'}</span>
          <span className="badge large">{property.saleLease}</span>
          <h2>{property.type} in {property.location}</h2>
          <div className="lightbox-info-grid">
            <div className="lightbox-info-item"><i className="fas fa-tag"></i><div><label>Price</label><p className="highlight">{property.currency==='TZS'?'TSh':'$'} {property.price}</p></div></div>
            <div className="lightbox-info-item"><i className="fas fa-vector-square"></i><div><label>Size</label><p>{property.size} sqm</p></div></div>
            <div className="lightbox-info-item"><i className="fas fa-building"></i><div><label>Type</label><p>{property.type}</p></div></div>
            <div className="lightbox-info-item"><i className="fas fa-map-marker-alt"></i><div><label>Location</label><p>{property.location}</p></div></div>
          </div>
          {property.amenities?.length>0 && <div className="lightbox-amenities"><h3><i className="fas fa-star"></i> Amenities</h3><div className="amenities-tags">{property.amenities.map((a,i)=><span key={i} className="amenity-tag"><i className="fas fa-check-circle"></i> {a}</span>)}</div></div>}
          <div className="lightbox-owner-section"><h3><i className="fas fa-user-circle"></i> Owner</h3><p><strong>{property.ownerName}</strong> · 📞 {property.ownerPhone}</p></div>
          <button className="btn-primary lightbox-contact-btn" onClick={()=>alert(`Contact ${property.ownerName} at ${property.ownerPhone}`)}><i className="fas fa-phone-alt"></i> Contact</button>
        </div>
      </div>
    </div>
  );
}

// ====== SERVICE PROFILES TAB ======
function ServiceProfilesTab({ profiles, categoryName, icon }) {
  return (
    <div>
      <h3 className="category-heading"><i className={`fas ${icon}`}></i> {categoryName}</h3>
      {profiles.length === 0 ? (
        <p className="empty-msg">No profiles available in this category yet. Check back soon!</p>
      ) : (
        <div className="service-profiles-grid">
          {profiles.map(profile => (
            <div key={profile.id} className="service-profile-card">
              {profile.imageUrl ? <img src={profile.imageUrl} alt={profile.name} className="service-profile-img" /> : <div className="service-profile-placeholder"><i className={`fas ${icon}`}></i></div>}
              <h4>{profile.name}</h4>
              <p className="service-profession">{profile.profession}</p>
              <p className="service-location"><i className="fas fa-map-marker-alt"></i> {profile.location}</p>
              <p className="service-experience"><i className="fas fa-briefcase"></i> {profile.experience} experience</p>
              <p className="service-rate"><i className="fas fa-money-bill-wave"></i> {profile.currency === 'TZS' ? 'TSh' : '$'} {profile.rate}/{profile.rateType}</p>
              <p className="service-contact"><i className="fas fa-phone"></i> {profile.phone}</p>
              {profile.description && <p className="service-desc">{profile.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ====== ABOUT ======
function About() {
  return (
    <section className="about-section">
      <h2 className="section-title">About KaribuHome</h2>
      <p className="about-text">Karibu means "welcome" in Swahili — and that's exactly how we treat every client. We connect families and investors to trusted properties and services across Tanzania.</p>
      <div className="about-cards">
        <div className="about-card"><i className="fas fa-bullseye about-icon"></i><h3>Mission</h3><p>Safe, simple, and enjoyable property & service solutions in Tanzania.</p></div>
        <div className="about-card"><i className="fas fa-eye about-icon"></i><h3>Vision</h3><p>Be the most trusted real estate and home services partner in East Africa.</p></div>
      </div>
    </section>
  );
}

// ====== CONTACT ======
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="contact-section">
      <h2 className="section-title">Get in Touch</h2>
      <p className="section-sub">Book a consultation or ask us anything.</p>
      {sent && <div className="success-msg"><i className="fas fa-check-circle"></i> Asante! Your request has been received.</div>}
      <form className="contact-form" onSubmit={e => { e.preventDefault(); setSent(true); setTimeout(() => setSent(false), 3000); }}>
        <div className="form-row"><div className="form-group"><label>Full Name</label><input type="text" required /></div><div className="form-group"><label>Email</label><input type="email" required /></div></div>
        <div className="form-group"><label>Phone</label><input type="tel" /></div>
        <div className="form-group"><label>Message</label><textarea rows="3"></textarea></div>
        <button type="submit" className="btn-primary" style={{width:'100%',justifyContent:'center'}}><i className="fas fa-paper-plane"></i> Send</button>
      </form>
      <div className="contact-info"><div><i className="fas fa-phone-alt"></i> +255 712 345 678</div><div><i className="fas fa-envelope"></i> karibu@karibuhome.co.tz</div></div>
    </section>
  );
}

// ====== DASHBOARD ======
function Dashboard({ addProperty, properties, deleteProperty, serviceProfiles, addServiceProfile, deleteServiceProfile, onLogout }) {
  const [activeSection, setActiveSection] = useState('properties');
  const [propForm, setPropForm] = useState({ type:'House', location:'', saleLease:'For Sale', price:'', currency:'TZS', size:'', ownerName:'', ownerPhone:'', images:[], imageUrl:'', amenities:[], status:'Available' });
  const [serviceForm, setServiceForm] = useState({ category:'fundi', name:'', profession:'', location:'', experience:'', rate:'', currency:'TZS', rateType:'per day', phone:'', description:'', imageUrl:'' });

  const toggleAmenity = (a) => { propForm.amenities.includes(a) ? setPropForm({...propForm, amenities: propForm.amenities.filter(x => x !== a)}) : setPropForm({...propForm, amenities: [...propForm.amenities, a]}); };

  const handlePropSubmit = (e) => {
    e.preventDefault();
    if (!propForm.location || !propForm.price || !propForm.ownerName || !propForm.ownerPhone) { alert('Fill all required fields'); return; }
    const allImages = [...propForm.images, propForm.imageUrl].filter(img => img && img.trim());
    addProperty({...propForm, id: Date.now(), images: allImages, imageUrl: allImages[0] || ''});
    setPropForm({ type:'House', location:'', saleLease:'For Sale', price:'', currency:'TZS', size:'', ownerName:'', ownerPhone:'', images:[], imageUrl:'', amenities:[], status:'Available' });
  };

  const handleServiceSubmit = (e) => {
    e.preventDefault();
    if (!serviceForm.name || !serviceForm.phone || !serviceForm.rate) { alert('Fill all required fields'); return; }
    addServiceProfile({...serviceForm, id: Date.now()});
    setServiceForm({ category:'fundi', name:'', profession:'', location:'', experience:'', rate:'', currency:'TZS', rateType:'per day', phone:'', description:'', imageUrl:'' });
  };

  const handleImageUpload = (e, isService) => {
    const files = Array.from(e.target.files);
    const readers = files.map(f => new Promise(res => { const r = new FileReader(); r.onload = ev => res(ev.target.result); r.readAsDataURL(f); }));
    Promise.all(readers).then(results => {
      if (isService) setServiceForm({...serviceForm, imageUrl: results[0]});
      else setPropForm({...propForm, images: [...propForm.images, ...results]});
    });
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2><i className="fas fa-tachometer-alt"></i> Admin Dashboard</h2>
        <button className="logout-btn" onClick={onLogout}><i className="fas fa-sign-out-alt"></i> Close & Lock</button>
      </div>

      {/* Dashboard Tabs */}
      <div className="dashboard-tabs">
        <button className={`dash-tab ${activeSection === 'properties' ? 'active' : ''}`} onClick={() => setActiveSection('properties')}><i className="fas fa-home"></i> Properties</button>
        <button className={`dash-tab ${activeSection === 'fundi' ? 'active' : ''}`} onClick={() => setActiveSection('fundi')}><i className="fas fa-tools"></i> Fundi</button>
        <button className={`dash-tab ${activeSection === 'cleaners' ? 'active' : ''}`} onClick={() => setActiveSection('cleaners')}><i className="fas fa-broom"></i> Cleaners</button>
        <button className={`dash-tab ${activeSection === 'moving' ? 'active' : ''}`} onClick={() => setActiveSection('moving')}><i className="fas fa-truck-moving"></i> Moving</button>
        <button className={`dash-tab ${activeSection === 'hire' ? 'active' : ''}`} onClick={() => setActiveSection('hire')}><i className="fas fa-car"></i> Hire</button>
      </div>

      {/* Properties Form */}
      {activeSection === 'properties' && (
        <div>
          <h3 className="form-section-title">Add New Property</h3>
          <form onSubmit={handlePropSubmit}>
            <div className="form-row">
              <div className="form-group"><label>Type</label><select value={propForm.type} onChange={e=>setPropForm({...propForm,type:e.target.value})}><option>House</option><option>Apartment</option><option>Plot</option></select></div>
              <div className="form-group"><label>Location *</label><input value={propForm.location} onChange={e=>setPropForm({...propForm,location:e.target.value})} required /></div>
              <div className="form-group"><label>Sale/Lease</label><select value={propForm.saleLease} onChange={e=>setPropForm({...propForm,saleLease:e.target.value})}><option>For Sale</option><option>For Lease</option></select></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label>Price *</label><input type="number" value={propForm.price} onChange={e=>setPropForm({...propForm,price:e.target.value})} required /></div>
              <div className="form-group"><label>Currency</label><select value={propForm.currency} onChange={e=>setPropForm({...propForm,currency:e.target.value})}><option>TZS</option><option>USD</option></select></div>
              <div className="form-group"><label>Size (sqm)</label><input value={propForm.size} onChange={e=>setPropForm({...propForm,size:e.target.value})} required /></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label>Status</label><select value={propForm.status} onChange={e=>setPropForm({...propForm,status:e.target.value})}><option value="Available">🟢 Available</option><option value="Sold">🔴 Sold</option><option value="Rented">🟠 Rented</option></select></div>
              <div className="form-group"><label>Owner *</label><input value={propForm.ownerName} onChange={e=>setPropForm({...propForm,ownerName:e.target.value})} required /></div>
              <div className="form-group"><label>Phone *</label><input type="tel" value={propForm.ownerPhone} onChange={e=>setPropForm({...propForm,ownerPhone:e.target.value})} required /></div>
            </div>
            <div className="form-group"><label>Amenities</label><div className="amenities-grid">{AMENITIES_OPTIONS.map(a => <div key={a} className={`amenity-option ${propForm.amenities.includes(a)?'selected':''}`} onClick={()=>toggleAmenity(a)}><i className={`fas fa-${propForm.amenities.includes(a)?'check-square':'square'}`}></i> {a}</div>)}</div></div>
            <div className="form-group"><label>Pictures</label><div className="upload-box" onClick={()=>document.getElementById('propFileInput').click()}><i className="fas fa-cloud-upload-alt"></i> Upload images</div><input id="propFileInput" type="file" accept="image/*" multiple onChange={e=>handleImageUpload(e,false)} style={{display:'none'}} />{propForm.images.length>0 && <div className="image-preview-grid">{propForm.images.map((img,i)=><div key={i} className="image-preview-item"><img src={img} alt="" /><button type="button" className="remove-img-btn" onClick={()=>setPropForm({...propForm,images:propForm.images.filter((_,j)=>j!==i)})}><i className="fas fa-times"></i></button></div>)}</div>}<input value={propForm.imageUrl} onChange={e=>setPropForm({...propForm,imageUrl:e.target.value})} placeholder="Or paste image URL" style={{marginTop:8,width:'100%',padding:10,borderRadius:8,border:'1px solid #ddd'}} /></div>
            <button type="submit" className="btn-primary"><i className="fas fa-plus-circle"></i> Add Property</button>
          </form>
          <h3 style={{margin:'25px 0 12px'}}>Properties ({properties.length})</h3>
          <div className="property-grid">
            {properties.map(p => (
              <div key={p.id} className="property-card" style={{position:'relative'}}>
                <button onClick={() => { if(window.confirm('Delete?')) deleteProperty(p.id); }} className="delete-btn"><i className="fas fa-trash-alt"></i></button>
                <div className={`availability-badge ${p.status==='Available'?'available':p.status==='Sold'?'sold':'rented'}`}><i className="fas fa-circle"></i> {p.status||'Available'}</div>
                <ImageGallery images={p.images?.length>0?p.images:[p.imageUrl]} />
                <span className="badge">{p.saleLease}</span>
                <h4>{p.type} · {p.location}</h4>
                <p><strong>{p.currency==='TZS'?'TSh':'$'} {p.price}</strong> | {p.size} sqm</p>
                <p className="owner">{p.ownerName} · 📞 {p.ownerPhone}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Service Profiles Form */}
      {activeSection !== 'properties' && (
        <div>
          <h3 className="form-section-title">Add New Profile to {SERVICE_CATEGORIES.find(c => c.id === activeSection)?.name}</h3>
          <form onSubmit={handleServiceSubmit}>
            <input type="hidden" value={activeSection} onChange={()=>{}} />
            <div className="form-row">
              <div className="form-group"><label>Full Name *</label><input value={serviceForm.name} onChange={e=>setServiceForm({...serviceForm, name:e.target.value, category:activeSection})} required /></div>
              <div className="form-group"><label>Profession/Specialty</label><input value={serviceForm.profession} onChange={e=>setServiceForm({...serviceForm, profession:e.target.value, category:activeSection})} placeholder="e.g., Electrician, Deep Cleaner, Mover" /></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label>Location</label><input value={serviceForm.location} onChange={e=>setServiceForm({...serviceForm, location:e.target.value, category:activeSection})} /></div>
              <div className="form-group"><label>Experience</label><input value={serviceForm.experience} onChange={e=>setServiceForm({...serviceForm, experience:e.target.value, category:activeSection})} placeholder="e.g., 5 years" /></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label>Rate *</label><input type="number" value={serviceForm.rate} onChange={e=>setServiceForm({...serviceForm, rate:e.target.value, category:activeSection})} required /></div>
              <div className="form-group"><label>Currency</label><select value={serviceForm.currency} onChange={e=>setServiceForm({...serviceForm, currency:e.target.value, category:activeSection})}><option>TZS</option><option>USD</option></select></div>
              <div className="form-group"><label>Per</label><select value={serviceForm.rateType} onChange={e=>setServiceForm({...serviceForm, rateType:e.target.value, category:activeSection})}><option value="per day">Per Day</option><option value="per hour">Per Hour</option><option value="per job">Per Job</option></select></div>
            </div>
            <div className="form-row">
              <div className="form-group"><label>Phone *</label><input type="tel" value={serviceForm.phone} onChange={e=>setServiceForm({...serviceForm, phone:e.target.value, category:activeSection})} required /></div>
            </div>
            <div className="form-group"><label>Description</label><textarea rows="2" value={serviceForm.description} onChange={e=>setServiceForm({...serviceForm, description:e.target.value, category:activeSection})}></textarea></div>
            <div className="form-group"><label>Profile Picture</label><div className="upload-box" onClick={()=>document.getElementById('serviceFileInput').click()}><i className="fas fa-cloud-upload-alt"></i> Upload photo</div><input id="serviceFileInput" type="file" accept="image/*" onChange={e=>handleImageUpload(e,true)} style={{display:'none'}} /><input value={serviceForm.imageUrl} onChange={e=>setServiceForm({...serviceForm, imageUrl:e.target.value, category:activeSection})} placeholder="Or paste image URL" style={{marginTop:8,width:'100%',padding:10,borderRadius:8,border:'1px solid #ddd'}} /></div>
            <button type="submit" className="btn-primary"><i className="fas fa-plus-circle"></i> Add Profile</button>
          </form>
          <h3 style={{margin:'25px 0 12px'}}>Profiles ({serviceProfiles.filter(p=>p.category===activeSection).length})</h3>
          <div className="service-profiles-grid">
            {serviceProfiles.filter(p=>p.category===activeSection).map(p => (
              <div key={p.id} className="service-profile-card" style={{position:'relative'}}>
                <button onClick={() => { if(window.confirm('Delete?')) deleteServiceProfile(p.id); }} className="delete-btn"><i className="fas fa-trash-alt"></i></button>
                {p.imageUrl ? <img src={p.imageUrl} alt={p.name} className="service-profile-img" /> : <div className="service-profile-placeholder"><i className={`fas ${SERVICE_CATEGORIES.find(c=>c.id===activeSection)?.icon}`}></i></div>}
                <h4>{p.name}</h4>
                <p className="service-profession">{p.profession}</p>
                <p className="service-rate"><i className="fas fa-money-bill-wave"></i> {p.currency==='TZS'?'TSh':'$'} {p.rate}/{p.rateType}</p>
                <p className="service-contact"><i className="fas fa-phone"></i> {p.phone}</p>
              </div>
            ))}
          </div>
        </div>
      )}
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
  const [serviceProfiles, setServiceProfiles] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const addProperty = (p) => setProperties([...properties, p]);
  const deleteProperty = (id) => setProperties(properties.filter(p => p.id !== id));
  const addServiceProfile = (p) => setServiceProfiles([...serviceProfiles, p]);
  const deleteServiceProfile = (id) => setServiceProfiles(serviceProfiles.filter(p => p.id !== id));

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
            <button className="dashboard-btn" onClick={() => isAuthenticated ? setIsAuthenticated(false) : setShowLogin(true)}>
              <i className={`fas fa-${isAuthenticated ? 'lock-open' : 'lock'}`}></i> {isAuthenticated ? ' Admin' : ' Admin'}
            </button>
          </nav>
        </div>
      </header>

      {showLogin && !isAuthenticated && <AdminLogin onLogin={() => { setIsAuthenticated(true); setShowLogin(false); }} onCancel={() => setShowLogin(false)} />}
      {isAuthenticated && <div className="container"><Dashboard addProperty={addProperty} properties={properties} deleteProperty={deleteProperty} serviceProfiles={serviceProfiles} addServiceProfile={addServiceProfile} deleteServiceProfile={deleteServiceProfile} onLogout={() => setIsAuthenticated(false)} /></div>}

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesHub properties={properties} serviceProfiles={serviceProfiles} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">
          <p><strong>KaribuHome</strong> — Your trusted partner in Tanzanian real estate & home services. 🌍</p>
          <p style={{fontSize:'0.85rem',marginTop:6}}>© 2025 KaribuHome. All rights reserved.</p>
        </div>
      </footer>

      <ChatBot />
    </BrowserRouter>
  );
}

export default App;