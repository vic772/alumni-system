import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  const stats = [
    { label: 'Connections', value: '247', icon: '👥' },
    { label: 'Events Attended', value: '12', icon: '📅' },
    { label: 'Donations', value: '₦250K', icon: '💰' },
    { label: 'Messages', value: '5', icon: '💬' },
    { label: 'Profile Complete', value: '85%', icon: '✓' }
  ]

  const quickActions = [
    { label: 'Edit Profile', link: '/profile', icon: '✏️' },
    { label: 'Register Events', link: '/events', icon: '📅' },
    { label: 'Donate', link: '/donation', icon: '💰' },
    { label: 'Find Alumni', link: '/alumni', icon: '🔍' },
    { label: 'Messages', link: '/messages', icon: '💬' }
  ]

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif', background: '#f8f9fa' }}>
      
      {/* 9. Sidebar Navigation */}
      <aside style={{ 
        width: sidebarOpen ? '240px' : '0', 
        background: 'white', 
        boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
        transition: 'width 0.3s',
        overflow: 'hidden',
        position: 'fixed',
        height: '100%',
        zIndex: 1000
      }}>
        <div style={{ padding: '20px' }}>
          <h3 style={{ color: '#1a73e8', margin: '0 0 20px' }}>Alumni Portal</h3>
          {['Dashboard', 'Profile', 'Events', 'Donations', 'Messages', 'Settings', 'Logout'].map(item => (
            <Link key={item} to={`/${item.toLowerCase()}`} style={navLink}>
              {item}
            </Link>
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, marginLeft: sidebarOpen ? '240px' : '0', transition: 'margin 0.3s' }}>
        
        {/* Mobile Menu Button */}
        <button onClick={() => setSidebarOpen(!sidebarOpen)} 
          style={{ position: 'fixed', top: '15px', left: '15px', zIndex: 1001, padding: '10px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: '5px' }}>
          ☰
        </button>

        <div style={{ padding: '60px 30px 30px', maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* 1. Welcome Section */}
          <section style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
            <img src="https://i.pravatar.cc/80?img=3" alt="Profile" style={{ width: '80px', height: '80px', borderRadius: '50%' }} />
            <div>
              <h1 style={{ margin: 0 }}>Welcome back, John!</h1>
              <p style={{ color: '#666', margin: '5px 0 0' }}>Here's what's happening in your alumni network</p>
            </div>
          </section>

          {/* 2. Dashboard Summary Cards */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px', marginBottom: '30px' }}>
            {stats.map(s => (
              <div key={s.label} style={cardStyle}>
                <div style={{ fontSize: '28px' }}>{s.icon}</div>
                <h3 style={{ margin: '10px 0 5px' }}>{s.value}</h3>
                <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>{s.label}</p>
              </div>
            ))}
          </section>

          {/* 3. Quick Action Buttons */}
          <section style={{ marginBottom: '30px' }}>
            <h3>Quick Actions</h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {quickActions.map(a => (
                <Link key={a.label} to={a.link} style={quickBtn}>
                  {a.icon} {a.label}
                </Link>
              ))}
            </div>
          </section>

          {/* 4 & 5. Recent Activities & Upcoming Events */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
            
            <section style={cardStyle}>
              <h3>Recent Activities</h3>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={activityItem}>Attended Tech Summit 2026</li>
                <li style={activityItem}>New message from Sarah Smith</li>
                <li style={activityItem}>Donated to Scholarship Fund</li>
                <li style={activityItem}>Profile updated 2 days ago</li>
              </ul>
            </section>

            <section style={cardStyle}>
              <h3>Upcoming Events</h3>
              <div style={{ marginBottom: '15px' }}>
                <p style={{ margin: '0 0 5px', fontWeight: 'bold' }}>Alumni Gala Night</p>
                <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>Dec 15, 2026 • 7:00 PM</p>
                <button style={smallBtn}>Register</button>
              </div>
              <div>
                <p style={{ margin: '0 0 5px', fontWeight: 'bold' }}>Career Fair 2026</p>
                <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>Jan 20, 2027 • 10:00 AM</p>
                <button style={smallBtn}>View</button>
              </div>
            </section>
          </div>

          {/* 6. Networking Section */}
          <section style={{ ...cardStyle, marginTop: '20px' }}>
            <h3>Networking</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              <div>
                <h4>Suggested Connections</h4>
                <p>Sarah Smith - Software Engineer</p>
                <p>Mike Johnson - Product Manager</p>
                <button style={smallBtn}>Connect</button>
              </div>
              <div>
                <h4>Mentorship</h4>
                <p>Available mentors: 12</p>
                <p>Your mentees: 2</p>
                <button style={smallBtn}>View Mentors</button>
              </div>
            </div>
          </section>

          {/* 7. Donation Section */}
          <section style={{ ...cardStyle, marginTop: '20px' }}>
            <h3>Support Campaigns</h3>
            <p><strong>Scholarship Fund 2026</strong> - ₦500K raised of ₦1M goal</p>
            <div style={{ height: '8px', background: '#eee', borderRadius: '4px', overflow: 'hidden', margin: '10px 0' }}>
              <div style={{ width: '50%', height: '100%', background: '#1a73e8' }}></div>
            </div>
            <button style={btnPrimary}>Donate Now</button>
          </section>

          {/* 8. Job/Career Section */}
          <section style={{ ...cardStyle, marginTop: '20px' }}>
            <h3>Career Opportunities</h3>
            <p>Software Engineer at TechCorp</p>
            <p>Internship: Data Analyst at DataFlow</p>
            <Link to="/careers" style={{ color: '#1a73e8' }}>View All Jobs →</Link>
          </section>

        </div>
      </main>
    </div>
  )
}

// Styles
const cardStyle = { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }
const navLink = { display: 'block', padding: '12px 0', color: '#333', textDecoration: 'none', borderBottom: '1px solid #eee' }
const quickBtn = { padding: '12px 20px', background: 'white', border: '1px solid #ddd', borderRadius: '8px', textDecoration: 'none', color: '#333' }
const smallBtn = { padding: '6px 15px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '8px', fontSize: '14px' }
const btnPrimary = { padding: '12px 25px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px' }
const activityItem = { padding: '10px 0', borderBottom: '1px solid #eee', fontSize: '14px' }