import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Thanks ${form.name}! We'll reply to ${form.email}`)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '70px 20px', background: '#1a73e8', color: 'white' }}>
        <h1 style={{ fontSize: '42px', margin: 0 }}>Contact Us</h1>
        <p style={{ fontSize: '18px', marginTop: '15px' }}>
          We'd love to hear from our alumni community. Reach out anytime.
        </p>
      </section>

      {/* Contact Info + Form */}
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', padding: '60px 20px' }}>
        
        {/* Contact Info */}
        <div>
          <h2>Get In Touch</h2>
          <p><strong>Email:</strong> alumni@school.edu</p>
          <p><strong>Phone:</strong> +234 800 123 4567</p>
          <p><strong>WhatsApp:</strong> +234 800 123 4568</p>
          <p><strong>Address:</strong> Alumni Office, Main Campus, Lagos</p>
          <p><strong>Hours:</strong> Mon-Fri, 8AM-5PM WAT</p>

          <h3 style={{ marginTop: '30px' }}>Follow Us</h3>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {['Facebook', 'Instagram', 'LinkedIn', 'X', 'YouTube'].map(s => (
              <a key={s} href="#" style={socialBtn}>{s}</a>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div style={{ background: '#f8f9fa', padding: '30px', borderRadius: '10px' }}>
          <h2>Send a Message</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Full Name *" required value={form.name} 
              onChange={e => setForm({...form, name: e.target.value})} style={inputStyle} />
            
            <input type="email" placeholder="Email Address *" required value={form.email}
              onChange={e => setForm({...form, email: e.target.value})} style={inputStyle} />
            
            <select style={inputStyle}>
              <option>General Inquiry</option>
              <option>Event Information</option>
              <option>Donation Support</option>
              <option>Transcript Request</option>
              <option>Partnership Request</option>
            </select>

            <input type="text" placeholder="Subject *" required value={form.subject}
              onChange={e => setForm({...form, subject: e.target.value})} style={inputStyle} />
            
            <textarea placeholder="Your Message *" required rows="5" value={form.message}
              onChange={e => setForm({...form, message: e.target.value})} style={{ ...inputStyle, resize: 'vertical' }} />

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" style={btnPrimary}>Submit</button>
              <button type="button" onClick={() => setForm({ name: '', email: '', subject: '', message: '' })} style={btnSecondary}>Reset</button>
            </div>
          </form>
        </div>
      </section>

      {/* Department Contacts */}
      <section style={{ padding: '40px 20px', background: '#f8f9fa' }}>
        <h2 style={{ textAlign: 'center' }}>Department Contacts</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '15px', marginTop: '20px' }}>
          {[
            { dept: 'Alumni Relations', email: 'alumni@school.edu', ext: '101' },
            { dept: 'Technical Support', email: 'support@school.edu', ext: '102' },
            { dept: 'Donations', email: 'donations@school.edu', ext: '103' },
            { dept: 'Events', email: 'events@school.edu', ext: '104' }
          ].map(d => (
            <div key={d.dept} style={cardStyle}>
              <h4 style={{ margin: '0 0 10px' }}>{d.dept}</h4>
              <p style={{ margin: 0 }}>{d.email}</p>
              <p style={{ margin: 0 }}>Ext. {d.ext}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}

// Styles
const inputStyle = { width: '100%', padding: '12px', marginBottom: '12px', border: '1px solid #ddd', borderRadius: '5px', boxSizing: 'border-box' }
const btnPrimary = { padding: '12px 25px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', flex: 1 }
const btnSecondary = { padding: '12px 25px', background: 'transparent', border: '1px solid #ccc', borderRadius: '5px', cursor: 'pointer', flex: 1 }
const socialBtn = { padding: '8px 16px', background: '#1a73e8', color: 'white', borderRadius: '5px', textDecoration: 'none', fontSize: '14px' }
const cardStyle = { padding: '15px', border: '1px solid #eee', borderRadius: '8px', background: 'white' }