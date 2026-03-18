import React, { useState, useEffect } from 'react';
import './App.css';

/**
 * NGO EVENT EXPLORER 🤝
 * 
 * A React application that allows users to:
 * - Browse social impact events
 * - Search events by name
 * - Register for events
 * - Track registered events count
 * 
 * State Management:
 * - events: All events fetched from API
 * - searchText: Current search query
 * - registeredEvents: Array of event IDs user has registered for
 * - loading: Loading state for API call
 * - error: Error state for failed API calls
 */

function App() {
  // ====================================================
  // STATE MANAGEMENT
  // ====================================================
  
  const [events, setEvents] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ====================================================
  // API INTEGRATION - useEffect for data fetching
  // ====================================================
  
  useEffect(() => {
    fetchEvents();
  }, []); // Empty dependency array - runs once on mount

  /**
   * Fetches events from API and transforms data
   * Maps posts to events with additional metadata
   */
  const fetchEvents = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      
      if (!response.ok) {
        throw new Error('Failed to fetch events');
      }
      
      const data = await response.json();
      
      // Realistic event data
      const realisticEvents = [
        {
          title: "Free Medical Camp for Rural Communities",
          description: "Join us for a comprehensive health check-up camp offering free consultations, medicine distribution, and health awareness sessions for underserved communities.",
          organizer: "Smile Foundation",
          category: "Healthcare"
        },
        {
          title: "Tree Plantation Drive - Make Earth Green Again",
          description: "Be part of our mission to plant 5,000 saplings across the city. Help us combat climate change and create a greener future for our children.",
          organizer: "Green Earth Initiative",
          category: "Environment"
        },
        {
          title: "Digital Literacy Workshop for Women",
          description: "Empowering women with essential computer skills, online safety awareness, and digital tools training to enhance their career opportunities.",
          organizer: "Women Empower India",
          category: "Women Empowerment"
        },
        {
          title: "Food Distribution Drive for Homeless",
          description: "Monthly food distribution program providing nutritious meals and essential supplies to homeless individuals and families in need.",
          organizer: "Feeding Hope Foundation",
          category: "Community Development"
        },
        {
          title: "Career Guidance Seminar for Underprivileged Students",
          description: "Free career counseling and mentorship program for students from low-income families, featuring industry experts and scholarship information.",
          organizer: "Teach For India",
          category: "Education"
        },
        {
          title: "Blood Donation Camp - Save Lives Today",
          description: "Organize a blood donation drive in collaboration with local hospitals. Every donation can save up to three lives. All donors receive certificates.",
          organizer: "Red Cross Society",
          category: "Healthcare"
        },
        {
          title: "Beach Clean-up and Ocean Conservation Awareness",
          description: "Join hands to clean our beaches and learn about marine conservation. All cleaning materials provided. Let's protect our oceans together!",
          organizer: "Ocean Warriors",
          category: "Environment"
        },
        {
          title: "Self-Defense Training for Girls and Women",
          description: "Free self-defense workshops conducted by certified trainers. Learn practical techniques to stay safe and build confidence.",
          organizer: "She Can Foundation",
          category: "Women Empowerment"
        },
        {
          title: "Free Tutoring Program for Slum Children",
          description: "Volunteer-led education initiative providing free homework help, reading sessions, and learning materials to children in underprivileged areas.",
          organizer: "Educate India",
          category: "Education"
        },
        {
          title: "Animal Rescue and Adoption Fair",
          description: "Find your furry friend! Meet rescued dogs and cats looking for loving homes. Adoption includes free vaccination and sterilization.",
          organizer: "PAWS Animal Welfare",
          category: "Animal Welfare"
        },
        {
          title: "Flood Relief Distribution Program",
          description: "Emergency relief effort providing food packets, clean water, medicines, and temporary shelter materials to flood-affected families.",
          organizer: "Disaster Relief Network",
          category: "Disaster Relief"
        },
        {
          title: "Mental Health Awareness Workshop",
          description: "Breaking the stigma around mental health. Free counseling sessions, stress management techniques, and support group meetings.",
          organizer: "Mind Matters Foundation",
          category: "Healthcare"
        },
        {
          title: "Skill Development Training for Youth",
          description: "Free vocational training in tailoring, computer basics, and handicrafts for unemployed youth. Placement assistance provided.",
          organizer: "Youth Skill India",
          category: "Community Development"
        },
        {
          title: "Old Age Home Visit and Care Program",
          description: "Spend quality time with elderly residents, organize cultural activities, and provide companionship to seniors in old age homes.",
          organizer: "Silver Years Care",
          category: "Community Development"
        },
        {
          title: "Menstrual Hygiene Awareness Campaign",
          description: "Educational sessions on menstrual health and distribution of free sanitary products to girls in rural schools.",
          organizer: "Period Positive India",
          category: "Women Empowerment"
        },
        {
          title: "Free Eye Check-up and Spectacles Distribution",
          description: "Comprehensive eye screening camp with free spectacles for those in need. Partnership with leading ophthalmologists.",
          organizer: "Vision Care Foundation",
          category: "Healthcare"
        },
        {
          title: "Stray Animal Feeding and Vaccination Drive",
          description: "Community initiative to feed street animals and provide free rabies vaccination. Help us care for our four-legged friends!",
          organizer: "Street Animal Care",
          category: "Animal Welfare"
        },
        {
          title: "Rural Development and Water Conservation Project",
          description: "Building rainwater harvesting systems and promoting sustainable farming practices in drought-affected villages.",
          organizer: "Rural Rise Foundation",
          category: "Environment"
        },
        {
          title: "Children's Day Celebration at Orphanage",
          description: "Organize games, distribute gifts, and celebrate with orphaned children. Volunteers and donations welcome!",
          organizer: "Child Hope Trust",
          category: "Child Welfare"
        },
        {
          title: "Blanket and Winter Clothing Distribution",
          description: "Donate and distribute warm clothes and blankets to homeless people during winter season. Collection drive ongoing.",
          organizer: "Warmth for All",
          category: "Community Development"
        }
      ];
      
      // Transform posts into event format with realistic data
      const transformedEvents = data.slice(0, 20).map((post, index) => ({
        id: post.id,
        title: realisticEvents[index].title,
        description: realisticEvents[index].description,
        date: generateRandomDate(),
        location: generateRandomLocation(),
        category: realisticEvents[index].category,
        organizer: realisticEvents[index].organizer,
        isPast: Math.random() > 0.7 // 30% chance of being a past event
      }));
      
      setEvents(transformedEvents);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ====================================================
  // HELPER FUNCTIONS - Generate random event data
  // ====================================================
  
  /**
   * Generates random future or past dates
   */
  const generateRandomDate = () => {
    const today = new Date();
    const daysOffset = Math.floor(Math.random() * 60) - 20; // -20 to +40 days
    const eventDate = new Date(today);
    eventDate.setDate(today.getDate() + daysOffset);
    
    return eventDate.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  /**
   * Generates random Indian cities for event locations
   */
  const generateRandomLocation = () => {
    const cities = [
      'Mumbai, Maharashtra',
      'Delhi, NCR',
      'Bangalore, Karnataka',
      'Hyderabad, Telangana',
      'Chennai, Tamil Nadu',
      'Kolkata, West Bengal',
      'Pune, Maharashtra',
      'Ahmedabad, Gujarat',
      'Jaipur, Rajasthan',
      'Lucknow, Uttar Pradesh'
    ];
    return cities[Math.floor(Math.random() * cities.length)];
  };



  // ====================================================
  // EVENT HANDLERS
  // ====================================================
  
  /**
   * Handles event registration
   * Adds/removes event ID from registeredEvents array
   */
  const handleRegister = (eventId) => {
    setRegisteredEvents(prev => {
      if (prev.includes(eventId)) {
        // Unregister - remove from array
        return prev.filter(id => id !== eventId);
      } else {
        // Register - add to array
        return [...prev, eventId];
      }
    });
  };

  /**
   * Handles search input changes
   */
  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  /**
   * Clears search filter
   */
  const clearSearch = () => {
    setSearchText('');
  };

  // ====================================================
  // DERIVED STATE - Filtered events based on search
  // ====================================================
  
  /**
   * Filters events based on search text
   * Searches in title, location, and category
   */
  const filteredEvents = events.filter(event => {
    const searchLower = searchText.toLowerCase();
    return (
      event.title.toLowerCase().includes(searchLower) ||
      event.location.toLowerCase().includes(searchLower) ||
      event.category.toLowerCase().includes(searchLower) ||
      event.organizer.toLowerCase().includes(searchLower)
    );
  });

  /**
   * Separates upcoming and past events (BONUS feature)
   */
  const upcomingEvents = filteredEvents.filter(event => !event.isPast);
  const pastEvents = filteredEvents.filter(event => event.isPast);

  // ====================================================
  // CONDITIONAL RENDERING - Loading State
  // ====================================================
  
  if (loading) {
    return (
      <div className="app">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading events...</p>
        </div>
      </div>
    );
  }

  // ====================================================
  // CONDITIONAL RENDERING - Error State
  // ====================================================
  
  if (error) {
    return (
      <div className="app">
        <div className="error-container">
          <h2>⚠️ Error Loading Events</h2>
          <p>{error}</p>
          <button onClick={fetchEvents} className="btn btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ====================================================
  // MAIN RENDER
  // ====================================================
  
  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <h1>🤝 NGO Event Explorer</h1>
        <p className="subtitle">Discover and register for social impact events</p>
      </header>

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-label">Total Events</span>
          <span className="stat-value">{events.length}</span>
        </div>
        <div className="stat-item highlight">
          <span className="stat-label">Registered Events</span>
          <span className="stat-value">{registeredEvents.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Available Events</span>
          <span className="stat-value">{filteredEvents.length}</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search events by name, location, or category..."
            value={searchText}
            onChange={handleSearchChange}
            className="search-input"
          />
          {searchText && (
            <button onClick={clearSearch} className="clear-btn" title="Clear search">
              ✕
            </button>
          )}
        </div>
        {searchText && (
          <p className="search-result-text">
            Found {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} matching "{searchText}"
          </p>
        )}
      </div>

      {/* CONDITIONAL RENDERING - No Events Found */}
      {filteredEvents.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No Events Found</h3>
          <p>Try adjusting your search criteria</p>
          {searchText && (
            <button onClick={clearSearch} className="btn btn-secondary">
              Clear Search
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Upcoming Events Section */}
          {upcomingEvents.length > 0 && (
            <section className="events-section">
              <h2 className="section-title">
                📅 Upcoming Events ({upcomingEvents.length})
              </h2>
              <div className="events-grid">
                {upcomingEvents.map(event => (
                  <EventCard
                    key={event.id}
                    event={event}
                    isRegistered={registeredEvents.includes(event.id)}
                    onRegister={handleRegister}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Past Events Section (BONUS) */}
          {pastEvents.length > 0 && (
            <section className="events-section past-events">
              <h2 className="section-title">
                🕒 Past Events ({pastEvents.length})
              </h2>
              <div className="events-grid">
                {pastEvents.map(event => (
                  <EventCard
                    key={event.id}
                    event={event}
                    isRegistered={registeredEvents.includes(event.id)}
                    onRegister={handleRegister}
                    isPast={true}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* Footer */}
      <footer className="app-footer">
        <p>Made by Udayveer for Social Impact | React Mini Project</p>
      </footer>
    </div>
  );
}

// ====================================================
// EVENT CARD COMPONENT
// Reusable component for displaying individual events
// ====================================================

/**
 * EventCard Component
 * 
 * Props:
 * - event: Event object with all details
 * - isRegistered: Boolean indicating registration status
 * - onRegister: Function to handle registration
 * - isPast: Boolean indicating if event is in the past
 */
function EventCard({ event, isRegistered, onRegister, isPast = false }) {
  return (
    <div className={`event-card ${isPast ? 'past-event' : ''}`}>
      {/* Category Badge */}
      <div className="event-header">
        <span className="category-badge">{event.category}</span>
        {isPast && <span className="past-badge">Past Event</span>}
      </div>

      {/* Event Title */}
      <h3 className="event-title">{event.title}</h3>

      {/* Event Details */}
      <div className="event-details">
        <div className="detail-item">
          <span className="detail-icon">📅</span>
          <span>{event.date}</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">📍</span>
          <span>{event.location}</span>
        </div>
        <div className="detail-item">
          <span className="detail-icon">🏢</span>
          <span>{event.organizer}</span>
        </div>
      </div>

      {/* Event Description */}
      <p className="event-description">
        {event.description.substring(0, 100)}...
      </p>

      {/* Register Button - Conditional rendering based on state */}
      <button
        onClick={() => onRegister(event.id)}
        className={`btn ${isRegistered ? 'btn-registered' : 'btn-primary'} ${isPast ? 'btn-disabled' : ''}`}
        disabled={isPast}
      >
        {isPast ? '🕒 Event Ended' : isRegistered ? '✅ Registered' : '📝 Register'}
      </button>
    </div>
  );
}

export default App;
