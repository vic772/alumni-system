import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ fontFamily: "'Poppins', 'Arial', sans-serif" }}>
      {/* Hero Section */}
      <section
        style={{
          background:
            "linear-gradient(120deg, #4f46e5 0%, #9333ea 50%, #ec4899 100%)",
          backgroundSize: "200% 200%",
          animation: "gradientMove 8s ease infinite",
          color: "white",
          padding: "100px 20px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              'url("https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600") center/cover',
            opacity: 0.15,
            mixBlendMode: "overlay",
          }}
        ></div>

        <div style={{ position: "relative", zIndex: 1 }}>
          <h1
            style={{
              fontSize: "3.5rem",
              marginBottom: "15px",
              fontWeight: 700,
            }}
          >
            Once a Student, Always Family
          </h1>
          <p
            style={{
              fontSize: "1.4rem",
              opacity: 0.95,
              maxWidth: "700px",
              margin: "0 auto 40px",
            }}
          >
            Reconnect. Contribute. Celebrate. Your alumni network awaits.
          </p>
          <div
            style={{
              display: "flex",
              gap: "15px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              to={"/event"}
              style={{
                padding: "16px 32px",
                fontSize: "1.1rem",
                border: "none",
                borderRadius: "50px",
                background: "white",
                color: "#4f46e5",
                cursor: "pointer",
                fontWeight: 600,
                boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                transition: "all 0.3s",
              }}
              onMouseOver={(e) =>
                (e.target.style.transform = "translateY(-3px)")
              }
              onMouseOut={(e) => (e.target.style.transform = "translateY(0)")}
            >
              Join Next Event
            </Link>
          </div>
        </div>

        <style>{`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}</style>
      </section>

      {/* Stats Section */}
      <section
        style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
          padding: "50px 20px",
          background: "#f8fafc",
          gap: "20px",
        }}
      >
        {[
          { num: "10K+", label: "Alumni Worldwide" },
          { num: "200+", label: "Events Hosted" },
          { num: "$2M+", label: "Scholarships Raised" },
          { num: "50+", label: "Countries Reached" },
        ].map((stat, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "2.5rem", color: "#4f46e5", margin: 0 }}>
              {stat.num}
            </h2>
            <p style={{ color: "#6b7280", fontSize: "1rem" }}>{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Quick Access Cards */}
      <section
        style={{ padding: "80px 20px", maxWidth: "1200px", margin: "0 auto" }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "2.5rem",
            marginBottom: "50px",
            color: "#1e293b",
          }}
        >
          What’s Next?
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "30px",
          }}
        >
          {[
            {
              title: "Events",
              desc: "Reunions, webinars, and meetups",
              emoji: "🎉",
              color: "#fbbf24",
            },
            {
              title: "Directory",
              desc: "Find classmates and mentors",
              emoji: "🌍",
              color: "#60a5fa",
            },
            {
              title: "Donate",
              desc: "Give back to the next gen",
              emoji: "💙",
              color: "#f87171",
            },
            {
              title: "News",
              desc: "Campus updates & stories",
              emoji: "📰",
              color: "#34d399",
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                padding: "30px",
                borderRadius: "20px",
                background: "white",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                transition: "all 0.3s ease",
                cursor: "pointer",
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 24px rgba(0,0,0,0.12)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.06)";
              }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: "15px" }}>
                {item.emoji}
              </div>
              <h3
                style={{
                  color: item.color,
                  marginBottom: "10px",
                  fontSize: "1.4rem",
                }}
              >
                {item.title}
              </h3>
              <p style={{ color: "#64748b", margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
