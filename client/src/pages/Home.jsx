import React from 'react';
import './Home.css'; 

// Import your images
import collegeLogo from '../assets/college_logo.png';
import clubLogo from "../assets/club_logo.png"; // Keeping this as .jpeg based on our fix

const Home = () => {
  // Data for the 3 Cards
  const events = [
    {
      title: "அகழ்",
      description: "தமிழ் இலக்கியத்தின் ஆழத்தை தேடும் அறிவுத் திருவிழா.",
      color: "#FF5722" // Deep Orange
    },
    {
      title: "பொங்கல்",
      description: "தமிழர் மரபையும் பண்பாட்டையும் போற்றும் பொங்கல் விழா.",
      color: "#FFC107" // Amber/Gold
    },
    {
      title: "விடியல்",
      description: "மாணவர்களின் கலைத்திறனை வெளிக்கொண்டு வரும் கலை நிகழ்ச்சி.",
      color: "#4CAF50" // Green
    }
  ];

  return (
    <div className="home-container">
      {/* Header Section */}
      <header className="hero-header">
        <img src={collegeLogo} alt="ACGCET Logo" className="logo" />
        <div className="header-text">
          <h2 className="college-name">அழகப்ப செட்டியார் அரசு பொறியியல் மற்றும் தொழில்நுட்பக் கல்லூரி</h2>
          <h1 className="club-name">முத்தமிழ் மன்றம்</h1>
          <p className="quote">"தமிழால் உயர்வோம், தமிழால் வாழ்வோம்"</p>
        </div>
        <img src={clubLogo} alt="Muthamizh Mandram Logo" className="logo" />
      </header>

      {/* Main Content Area */}
      <main style={{ padding: '40px 20px', textAlign: 'center' }}>
        <h3>வருக வருக என வரவேற்கிறோம்!</h3>
        <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '40px' }}>
          எங்கள் அதிகாரப்பூர்வ இணையதளத்திற்கு உங்களை அன்புடன் வரவேற்கிறோம்.
        </p>

        {/* --- NEW: Section Heading --- */}
        <h2 className="section-title">முப்பெரும் விழா</h2>
        
        {/* --- Cards Section --- */}
        <div className="cards-wrapper">
          {events.map((event, index) => (
            <div key={index} className="event-card">
              <div className="card-icon" style={{ backgroundColor: event.color }}>
                {event.title.charAt(0)}
              </div>
              <h2 className="card-title">{event.title}</h2>
              <p className="card-desc">{event.description}</p>
              <button className="card-btn">மேலும் அறிய</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;