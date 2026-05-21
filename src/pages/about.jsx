export default function About() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <section style={{ maxWidth: '900px', margin: '60px auto', padding: '0 20px' }}>
        <h1 style={{ color: '#1e3a8a', fontSize: '2.5rem' }}>About Our Alumni Network</h1>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.7', color: '#374151' }}>
          Founded in 1998, our alumni network connects 10,000+ graduates across 50 countries.
          We’re here to keep the community alive, support current students, and celebrate every win together.
        </p>
      </section>

      <section style={{ background: '#f8fafc', padding: '60px 20px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ color: '#1e3a8a', fontSize: '2rem', marginBottom: '20px' }}>Our Mission</h2>
          <ul style={{ fontSize: '1.1rem', lineHeight: '2', color: '#374151' }}>
            <li>🌍 Foster lifelong connections between alumni</li>
            <li>🎓 Provide mentorship and career support</li>
            <li>💙 Fund scholarships and campus initiatives</li>
            <li>🎉 Host events that bring everyone together</li>
          </ul>
        </div>
      </section>

      <section style={{ maxWidth: '900px', margin: '60px auto', padding: '0 20px' }}>
        <h2 style={{ color: '#1e3a8a', fontSize: '2rem', marginBottom: '30px' }}>Meet the Team</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px' }}>
          {[
            { name: 'Dr. Adebayo', role: 'Alumni Director' },
            { name: 'Linda Chen', role: 'Events Coordinator' },
            { name: 'Marcus Lee', role: 'Fundraising Lead' }
          ].map((person, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                width: '120px', height: '120px', borderRadius: '50%',
                background: '#e0e7ff', margin: '0 auto 15px'
              }}></div>
              <h3 style={{ margin: '0', color: '#1e293b' }}>{person.name}</h3>
              <p style={{ margin: '5px 0 0', color: '#6b7280' }}>{person.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}