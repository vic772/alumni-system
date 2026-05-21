import { useState } from 'react'

export default function Donation() {
  const [amount, setAmount] = useState(5000)
  const [customAmount, setCustomAmount] = useState('')
  const raised = 3500000
  const goal = 5000000
  const percent = Math.round((raised / goal) * 100)

  const handleDonate = (e) => {
    e.preventDefault()
    const finalAmount = customAmount ? parseInt(customAmount) : amount
    alert(`Thank you for donating ₦${finalAmount.toLocaleString()}!`)
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '80px 20px', background: '#1a73e8', color: 'white' }}>
        <h1 style={{ fontSize: '42px', margin: 0 }}>Support Future Generations Through Alumni Giving</h1>
        <p style={{ fontSize: '18px', margin: '20px 0 30px' }}>Your contribution creates opportunities for students today.</p>
        <a href="#donate"><button style={btnWhite}>Donate Now</button></a>
      </section>

      {/* Progress */}
      <section style={{ padding: '50px 20px' }}>
        <h2>Scholarship Fund 2026</h2>
        <p>Help us fund scholarships for 100 deserving students this year.</p>
        
        <div style={{ background: '#eee', borderRadius: '20px', height: '25px', margin: '20px 0', overflow: 'hidden' }}>
          <div style={{ width: `${percent}%`, background: '#1a73e8', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
            {percent}%
          </div>
        </div>
        <p><strong>₦{raised.toLocaleString()}</strong> raised of <strong>₦{goal.toLocaleString()}</strong> goal</p>
      </section>

      {/* Donation Form */}
      <section id="donate" style={{ background: '#f8f9fa', padding: '50px 20px' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', background: 'white', padding: '40px', borderRadius: '10px' }}>
          <h2>Make a Donation</h2>
          
          {/* Preset Amounts */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
            {[1000, 5000, 10000, 50000].map(a => (
              <button key={a} onClick={() => { setAmount(a); setCustomAmount('') }} 
                style={amount === a ? btnPrimary : btnOutline}>
                ₦{a.toLocaleString()}
              </button>
            ))}
          </div>
          
          <input type="number" placeholder="Custom Amount" value={customAmount} 
            onChange={(e) => setCustomAmount(e.target.value)} style={inputStyle} />

          <form onSubmit={handleDonate}>
            <input type="text" placeholder="Full Name" required style={inputStyle} />
            <input type="email" placeholder="Email Address" required style={inputStyle} />
            
            <select style={inputStyle}>
              <option>Scholarship Fund</option>
              <option>Student Welfare</option>
              <option>Building Project</option>
            </select>
            
            <select style={inputStyle}>
              <option>Paystack</option>
              <option>Flutterwave</option>
              <option>Bank Transfer</option>
            </select>

            <label style={{ display: 'block', margin: '15px 0' }}>
              <input type="checkbox" /> Donate Anonymously
            </label>

            <button type="submit" style={btnPrimaryLarge}>Donate Now</button>
          </form>
        </div>
      </section>

      {/* Impact */}
      <section style={{ padding: '50px 20px', display: 'flex', justifyContent: 'space-around', textAlign: 'center', flexWrap: 'wrap' }}>
        <div><h2 style={statStyle}>500+</h2><p>Students Supported</p></div>
        <div><h2 style={statStyle}>₦50M+</h2><p>Total Raised</p></div>
        <div><h2 style={statStyle}>100</h2><p>Scholarships Awarded</p></div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '50px 20px', maxWidth: '700px', margin: '0 auto' }}>
        <h2>FAQ</h2>
        <details style={faqStyle}><summary>Is my payment secure?</summary><p>Yes, 256-bit SSL encryption.</p></details>
        <details style={faqStyle}><summary>Can I get a receipt?</summary><p>Yes, emailed after payment.</p></details>
      </section>

    </div>
  )
}

// Styles
const btnPrimary = { padding: '12px 24px', background: '#1a73e8', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }
const btnPrimaryLarge = { ...btnPrimary, width: '100%', padding: '15px', fontSize: '18px', marginTop: '20px' }
const btnOutline = { padding: '12px 24px', background: 'transparent', border: '1px solid #1a73e8', color: '#1a73e8', borderRadius: '5px', cursor: 'pointer' }
const btnWhite = { padding: '15px 30px', background: 'white', color: '#1a73e8', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '18px' }
const inputStyle = { width: '100%', padding: '12px', marginBottom: '15px', border: '1px solid #ddd', borderRadius: '5px', boxSizing: 'border-box' }
const statStyle = { fontSize: '36px', color: '#1a73e8', margin: 0 }
const faqStyle = { marginBottom: '15px', padding: '15px', border: '1px solid #eee', borderRadius: '5px' }