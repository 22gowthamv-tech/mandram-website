import React from 'react';
import './Footer.css';
import { Mail, Phone, MapPin } from 'lucide-react'; // Icons

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        
        {/* Section 1: About */}
        <div className="footer-section">
          <h3>முத்தமிழ் மன்றம்</h3>
          <p>எங்கள் கல்லூரியின் தமிழ் கலாச்சாரத்தை வளர்க்கும் ஒரு சிறிய முயற்சி.</p>
        </div>

        {/* Section 2: Quick Links */}
        <div className="footer-section">
          <h3>விரைவு இணைப்புகள்</h3>
          <ul>
            <li><a href="/">முகப்பு</a></li>
            <li><a href="/events">நிகழ்வுகள்</a></li>
            <li><a href="/team">குழு</a></li>
            <li><a href="/contact">தொடர்பு</a></li>
          </ul>
        </div>

        {/* Section 3: Contact Info */}
        <div className="footer-section">
          <h3>தொடர்புக்கு</h3>
          <p><MapPin size={16} /> அழகப்ப செட்டியார் அரசு பொறியியல்<br/> மற்றும் தொழில்நுட்பக் கல்லூரி</p>
          <p><Mail size={16} /> **********@accet.edu.in</p>
          <p><Phone size={16} /> +91 ***** *****</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 முத்தமிழ் மன்றம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.</p>
      </div>
    </footer>
  );
};

export default Footer;