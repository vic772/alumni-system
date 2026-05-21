export default function Events() {
  const events = [
    { date: 'Dec 15, 2026', title: 'Annual Reunion Gala', loc: 'Grand Hall', type: 'Social' },
    { date: 'Jan 20, 2027', title: 'Career Networking Night', loc: 'Business Center', type: 'Career' },
    { date: 'Feb 10, 2027', title: 'Alumni vs Students Football', loc: 'University Field', type: 'Sports' },
    { date: 'Mar 5, 2027', title: 'Tech Alumni Panel', loc: 'Online', type: 'Career' }
  ]

  return (
    <div style={{ maxWidth: '1000px', margin: '60px auto', padding: '0 20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ color: '#1e3a8a', fontSize: '2.5rem', marginBottom: '10px' }}>Upcoming Events</h1>
      <p style={{ color: '#6b7280', marginBottom: '40px' }}>Join fellow alumni for networking, fun, and giving back.</p>

      <div style={{ display: 'grid', gap: '20px' }}>
        {events.map((e, i) => (
          <div key={i} style={{
            display: 'flex', gap: '20px', padding: '25px',
            background: 'white', borderRadius: '12px',
            border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            alignItems: 'center', flexWrap: 'wrap'
          }}>
            <div style={{
              background: '#4f46e5', color: 'white', padding: '15px',
              borderRadius: '10px', textAlign: 'center', minWidth: '80px'
            }}>
              <div style={{ fontSize: '0.8rem' }}>{e.date.split(',')[0].split(' ')[0]}</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{e.date.split(' ')[1]}</div>
            </div>
            <div style={{ flex: 1 }}>
              <span style={{
                display: 'inline-block', padding: '4px 12px', background: '#e0e7ff',
                color: '#4338ca', borderRadius: '20px', fontSize: '0.8rem', marginBottom: '8px'
              }}>{e.type}</span>
              <h3 style={{ margin: '0 0 5px', color: '#1e293b' }}>{e.title}</h3>
              <p style={{ margin: 0, color: '#6b7280' }}>{e.loc}</p>
            </div>
            <button style={{
              padding: '10px 20px', background: '#4f46e5', color: 'white',
              border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600
            }}>RSVP</button>
          </div>
        ))}
      </div>
    </div>
  )
}