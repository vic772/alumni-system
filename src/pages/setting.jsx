import { useState } from 'react'

export default function Settings() {
  const [activeTab, setActiveTab] = useState('account')
  const [message, setMessage] = useState({ type: '', text: '' })
  
  const [settings, setSettings] = useState({
    username: 'johndoe',
    email: 'john@email.com',
    password: '',
    bio: 'Software developer and alumni',
    profileVis: 'alumni-only',
    emailNotifs: true,
    eventNotifs: true,
    messageNotifs: false,
    twoFA: false,
    theme: 'light',
    language: 'English'
  })

  const handleSave = () => {
    setMessage({ type: 'success', text: 'Settings saved successfully!' })
    setTimeout(() => setMessage({ type: '', text: '' }), 3000)
  }

  const handleDelete = () => {
    if (confirm('Are you sure? This cannot be undone.')) {
      alert('Account deleted')
    }
  }

  const tabs = ['account', 'profile', 'privacy', 'notifications', 'security', 'connected', 'preferences']

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#f8f9fa', minHeight: '100vh', padding: '20px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        
        {/* Sidebar Tabs */}
        <div style={{ flex: '1 1 200px', background: 'white', padding: '20px', borderRadius: '10px', height: 'fit-content' }}>
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              style={{
                width: '100%', padding: '12px', marginBottom: '8px', border: 'none',
                background: activeTab === tab ? '#1a73e8' : 'transparent',
                color: activeTab === tab ? 'white' : '#333',
                borderRadius: '5px', cursor: 'pointer', textAlign: 'left', textTransform: 'capitalize'
              }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ flex: '3 1 500px', background: 'white', padding: '30px', borderRadius: '10px' }}>
          
          {message.text && (
            <div style={{ 
              padding: '12px', marginBottom: '20px', borderRadius: '5px',
              background: message.type === 'success' ? '#d4edda' : '#f8d7da',
              color: message.type === 'success' ? '#155724' : '#721c24'
            }}>
              {message.text}
            </div>
          )}

          {/* 1. Account Settings */}
          {activeTab === 'account' && (
            <>
              <h2>Account Settings</h2>
              <input placeholder="Username" value={settings.username} 
                onChange={(e) => setSettings({...settings, username: e.target.value})} style={inputStyle} />
              <input type="email" placeholder="Email" value={settings.email}
                onChange={(e) => setSettings({...settings, email: e.target.value})} style={inputStyle} />
              <input type="password" placeholder="New Password"
                onChange={(e) => setSettings({...settings, password: e.target.value})} style={inputStyle} />
            </>
          )}

          {/* 2. Profile Settings */}
          {activeTab === 'profile' && (
            <>
              <h2>Profile Settings</h2>
              <input type="file" accept="image/*" style={inputStyle} />
              <textarea placeholder="Bio" value={settings.bio}
                onChange={(e) => setSettings({...settings, bio: e.target.value})} 
                rows="4" style={{ ...inputStyle, resize: 'vertical' }} />
              <button style={btnOutline}>Edit Full Profile</button>
            </>
          )}

          {/* 3. Privacy Settings */}
          {activeTab === 'privacy' && (
            <>
              <h2>Privacy Settings</h2>
              <label>Profile Visibility</label>
              <select value={settings.profileVis} 
                onChange={(e) => setSettings({...settings, profileVis: e.target.value})} style={inputStyle}>
                <option value="public">Public</option>
                <option value="alumni-only">Alumni Only</option>
                <option value="private">Private</option>
              </select>
              <label style={checkboxStyle}>
                <input type="checkbox" /> Allow connection requests
              </label>
            </>
          )}

          {/* 4. Notification Settings */}
          {activeTab === 'notifications' && (
            <>
              <h2>Notification Settings</h2>
              <label style={checkboxStyle}>
                <input type="checkbox" checked={settings.emailNotifs}
                  onChange={(e) => setSettings({...settings, emailNotifs: e.target.checked})} />
                Email notifications
              </label>
              <label style={checkboxStyle}>
                <input type="checkbox" checked={settings.eventNotifs}
                  onChange={(e) => setSettings({...settings, eventNotifs: e.target.checked})} />
                Event reminders
              </label>
              <label style={checkboxStyle}>
                <input type="checkbox" checked={settings.messageNotifs}
                  onChange={(e) => setSettings({...settings, messageNotifs: e.target.checked})} />
                Message notifications
              </label>
            </>
          )}

          {/* 5. Security Settings */}
          {activeTab === 'security' && (
            <>
              <h2>Security Settings</h2>
              <label style={checkboxStyle}>
                <input type="checkbox" checked={settings.twoFA}
                  onChange={(e) => setSettings({...settings, twoFA: e.target.checked})} />
                Enable Two-Factor Authentication
              </label>
              <p><strong>Last Login:</strong> Dec 10, 2026 - Lagos, Nigeria</p>
              <button style={btnOutline}>View Login History</button>
              <button style={btnOutline}>Logout from All Devices</button>
            </>
          )}

          {/* 6. Connected Accounts */}
          {activeTab === 'connected' && (
            <>
              <h2>Connected Accounts</h2>
              <div style={connectedStyle}>
                <span>Google</span>
                <button style={btnSmall}>Connect</button>
              </div>
              <div style={connectedStyle}>
                <span>LinkedIn</span>
                <button style={btnSmall}>Connect</button>
              </div>
            </>
          )}

          {/* 7. Preferences */}
          {activeTab === 'preferences' && (
            <>
              <h2>Preferences</h2>
              <label>Theme</label>
              <select value={settings.theme}
                onChange={(e) => setSettings({...settings, theme: e.target.value})} style={inputStyle}>
                <option value="light">Light Mode</option>
                <option value="dark">Dark Mode</option>
              </select>
              <label>Language</label>
              <select value={settings.language}
                onChange={(e) => setSettings({...settings, language: e.target.value})} style={inputStyle}>
                <option>English</option>
                <option>French</option>
                <option>Spanish</option>
              </select>
            </>
          )}

          {/* 8. Buttons */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '30px', flexWrap: 'wrap', borderTop: '1px solid #eee', paddingTop: '20px' }}>
            <button onClick={handleSave} style={btnPrimary}>Save Changes</button>
            <button onClick={() => setMessage({ type: '', text: '' })} style={btnSecondary}>Cancel</button>
            <button onClick={handleDelete} style={btnDanger}>Delete Account</button>
            <button onClick={() => alert('Logged out')} style={btnOutline}>Logout</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Styles
const inputStyle = { width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '5px', boxSizing: 'border-box' }
const checkboxStyle = { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }
const connectedStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', border: '1px solid #eee', borderRadius: '5px', marginBottom: '10px' }
const btnPrimary = { padding: '12px 25px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }
const btnSecondary = { padding: '12px 25px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }
const btnOutline = { padding: '12px 20px', background: 'transparent', border: '1px solid #1a73e8', color: '#1a73e8', borderRadius: '5px', cursor: 'pointer', marginBottom: '10px' }
const btnSmall = { padding: '8px 15px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }
const btnDanger = { padding: '12px 25px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }