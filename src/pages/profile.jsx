import { useState } from 'react'

export default function Profile() {
  const [profile] = useState({
    name: 'John Doe',
    year: '2020',
    dept: 'Computer Science',
    degree: 'B.Sc Computer Science',
    job: 'Software Engineer',
    company: 'XYZ Ltd',
    location: 'Lagos, Nigeria',
    badge: 'Verified Alumni'
  })

  const [privacy, setPrivacy] = useState({
    email: 'alumni-only',
    phone: 'private',
    address: 'private'
  })

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1100px', margin: '0 auto', background: '#f8f9fa' }}>

      {/* 1. Profile Header */}
      <section style={{ background: 'white', paddingBottom: '30px' }}>
        <div style={{ height: '200px', background: 'linear-gradient(135deg, #1a73e8, #4285f4)' }}></div>
        <div style={{ padding: '0 40px', marginTop: '-60px' }}>
          <div style={{ display: 'flex', alignItems: 'end', gap: '30px', flexWrap: 'wrap' }}>
            <img src="https://i.pravatar.cc/150?img=3" alt="Profile" style={{ width: '120px', height: '120px', borderRadius: '50%', border: '5px solid white' }} />
            <div style={{ flex: 1 }}>
              <h1 style={{ margin: '10px 0 5px' }}>{profile.name}</h1>
              <p style={{ margin: 0, fontSize: '18px', color: '#555' }}>{profile.degree} (Class of {profile.year})</p>
              <p style={{ margin: '5px 0', fontSize: '16px' }}>{profile.job} at {profile.company}</p>
              <p style={{ margin: 0, color: '#666' }}>📍 {profile.location}</p>
              <span style={{ display: 'inline-block', marginTop: '10px', padding: '5px 12px', background: '#e8f0fe', color: '#1a73e8', borderRadius: '20px', fontSize: '14px' }}>
                ✓ {profile.badge}
              </span>
            </div>
            <button style={btnPrimary}>Edit Profile</button>
          </div>
        </div>
      </section>

      {/* 2. Personal Information */}
      <section style={sectionStyle}>
        <h2>Personal Information</h2>
        <div style={gridStyle}>
          <InfoRow label="Full Name" value="John Doe" />
          <InfoRow label="Gender" value="Male" />
          <InfoRow label="Date of Birth" value="15 Jan 1998" privacy={privacy.email} onChange={(v) => setPrivacy({...privacy, email: v})} />
          <InfoRow label="Email" value="john@email.com" privacy={privacy.email} onChange={(v) => setPrivacy({...privacy, email: v})} />
          <InfoRow label="Phone" value="+234 800 123 4567" privacy={privacy.phone} onChange={(v) => setPrivacy({...privacy, phone: v})} />
          <InfoRow label="Address" value="Lagos, Nigeria" privacy={privacy.address} onChange={(v) => setPrivacy({...privacy, address: v})} />
          <InfoRow label="Nationality" value="Nigerian" />
        </div>
      </section>

      {/* 3. Academic Information */}
      <section style={sectionStyle}>
        <h2>Academic Information</h2>
        <div style={gridStyle}>
          <InfoRow label="Student ID" value="CSC/2016/001" />
          <InfoRow label="Faculty" value="Science" />
          <InfoRow label="Department" value="Computer Science" />
          <InfoRow label="Course" value="B.Sc Computer Science" />
          <InfoRow label="Class" value="Second Class Upper" />
          <InfoRow label="Graduation Year" value="2020" />
        </div>
        <div style={{ marginTop: '20px' }}>
          <p><strong>Achievements:</strong> Best Graduating Student 2020</p>
          <p><strong>Clubs:</strong> Tech Club, Coding Society</p>
        </div>
        <button style={btnOutline}>Upload Certificate</button>
      </section>

      {/* 4. Professional Information */}
      <section style={sectionStyle}>
        <h2>Professional Information</h2>
        <div style={gridStyle}>
          <InfoRow label="Job Title" value="Software Engineer" />
          <InfoRow label="Company" value="XYZ Ltd" />
          <InfoRow label="Industry" value="Technology" />
          <InfoRow label="Experience" value="4 Years" />
        </div>
        <div style={{ marginTop: '15px' }}>
          <p><strong>Skills:</strong> React, Node.js, Python, AWS</p>
          <p><strong>LinkedIn:</strong> <a href="#">linkedin.com/in/johndoe</a></p>
          <p><strong>Portfolio:</strong> <a href="#">johndoe.dev</a></p>
        </div>
        <button style={btnOutline}>Upload Resume</button>
      </section>

      {/* 5. Biography */}
      <section style={sectionStyle}>
        <h2>About Me</h2>
        <p>Passionate software developer focused on AI and web technologies. I love building products that solve real problems and mentoring junior developers.</p>
        <p><strong>Interests:</strong> AI, Open Source, Mentoring</p>
        <p><strong>Hobbies:</strong> Reading, Football, Photography</p>
      </section>

      {/* 6. Networking & Connections */}
      <section style={sectionStyle}>
        <h2>Connections</h2>
        <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
          <div><strong>247</strong> Connections</div>
          <div><strong>12</strong> Mutual</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
          {[1,2,3,4].map(i => (
            <div key={i} style={cardStyle}>
              <img src={`https://i.pravatar.cc/60?img=${i}`} style={{ borderRadius: '50%' }} alt="" />
              <p style={{ margin: '10px 0 5px' }}>Sarah Smith</p>
              <button style={btnSmall}>Message</button>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Alumni Activity */}
      <section style={sectionStyle}>
        <h2>Recent Activity</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={activityItem}>Attended Alumni Tech Summit 2026</li>
          <li style={activityItem}>Donated ₦50,000 to Scholarship Fund</li>
          <li style={activityItem}>Mentored 2 students this month</li>
          <li style={activityItem}>Posted: "Excited to share my new project!"</li>
        </ul>
      </section>

      {/* 8. Event Participation */}
      <section style={sectionStyle}>
        <h2>Events</h2>
        <h4>Upcoming</h4>
        <div style={cardStyle}>
          <p><strong>Alumni Gala Night</strong></p>
          <p>Dec 15, 2026 • Lagos Continental Hotel</p>
          <button style={btnSmall}>Download Ticket</button>
        </div>

        <h4 style={{ marginTop: '20px' }}>Past Events</h4>
        <div style={cardStyle}>
          <p><strong>Career Fair 2026</strong></p>
          <p>Oct 20, 2026</p>
          <button style={btnSmall}>Download Certificate</button>
        </div>
      </section>

      {/* 9. Donation & Contribution */}
      <section style={sectionStyle}>
        <h2>Donations & Contributions</h2>
        <div style={{ display: 'flex', gap: '30px', marginBottom: '20px' }}>
          <div><h3 style={{ margin: 0, color: '#1a73e8' }}>₦250,000</h3><p>Total Contributed</p></div>
          <div><h3 style={{ margin: 0, color: '#1a73e8' }}>5</h3><p>Campaigns Supported</p></div>
        </div>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={activityItem}>Scholarship Fund 2026 - ₦100,000</li>
          <li style={activityItem}>Library Project - ₦50,000</li>
          <li style={activityItem}>Student Welfare - ₦100,000</li>
        </ul>
        <span style={{ padding: '5px 12px', background: '#ffd700', borderRadius: '20px', fontSize: '14px' }}>🥇 Gold Donor</span>
      </section>

      {/* 10. Mentorship */}
      <section style={sectionStyle}>
        <h2>Mentorship</h2>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '15px' }}>
          <span>Status: <strong style={{ color: 'green' }}>Available as Mentor</strong></span>
        </div>
        <p><strong>Areas:</strong> Software Engineering, Career Guidance, Interview Prep</p>
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
          <button style={btnPrimary}>Book Session</button>
          <button style={btnOutline}>View Requests</button>
        </div>
      </section>

    </div>
  )
}

// Helper Components
function InfoRow({ label, value, privacy, onChange }) {
  return (
    <div>
      <p style={{ margin: '0 0 5px', fontSize: '14px', color: '#666' }}>{label}</p>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <p style={{ margin: 0, fontWeight: 'bold' }}>{value}</p>
        {privacy && (
          <select value={privacy} onChange={(e) => onChange(e.target.value)} style={{ fontSize: '12px', padding: '2px 5px' }}>
            <option value="public">Public</option>
            <option value="alumni-only">Alumni Only</option>
            <option value="private">Private</option>
          </select>
        )}
      </div>
    </div>
  )
}

// Styles
const sectionStyle = { background: 'white', margin: '20px', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }
const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }
const cardStyle = { padding: '15px', border: '1px solid #eee', borderRadius: '8px', textAlign: 'center', background: 'white' }
const activityItem = { padding: '12px 0', borderBottom: '1px solid #eee' }
const btnPrimary = { padding: '10px 20px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }
const btnOutline = { padding: '10px 20px', background: 'transparent', border: '1px solid #1a73e8', color: '#1a73e8', borderRadius: '5px', cursor: 'pointer' }
const btnSmall = { padding: '5px 15px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px' }