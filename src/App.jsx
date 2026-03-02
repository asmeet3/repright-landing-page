import './App.css'

function App() {
  

  return (
    <>
      <nav>
    <div className="logo">
      Rep<span>Right</span>
    </div>
    <ul className="nav-links" id="navLinks">
      <li>
        <a href="#features">Features</a>
      </li>
      <li>
        <a href="#how">How It Works</a>
      </li>
      <li>
        <a href="#devices">Devices</a>
      </li>
    </ul>
    <button
      className="hamburger"
      onclick="document.getElementById('navLinks').classList.toggle('open')"
    >
      <span />
      <span />
      <span />
    </button>
  </nav>
  <section className="hero">
    <div className="blob blob-1" />
    <div className="blob blob-2" />
    <div className="blob blob-3" />
    <div className="hero-inner">
      <div className="badge">
        <span className="badge-dot" />
        AI-Powered · Real-Time · Coming Soon
      </div>
      <h1>
        Your Personal
        <br />
        <span className="hl">Form Coach,</span>
        <br />
        In Your Camera
      </h1>
      <p className="hero-sub">
        RepRight detects your body in real time and gives you instant feedback
        on your exercise posture — no wearable, no trainer, just your camera.
      </p>
      <div className="hero-actions">
        <button
          className="btn-o"
          onclick="document.getElementById('how').scrollIntoView({behavior:'smooth'})"
        >
          See How It Works
        </button>
      </div>
    </div>
    <div className="mockup-wrap">
      <div className="mockup">
        <div className="mockup-bar">
          <div className="dot dot-r" />
          <div className="dot dot-y" />
          <div className="dot dot-g" />
          <span
            style={{
              color: "var(--muted)",
              fontSize: ".75rem",
              marginLeft: ".4rem"
            }}
          >
            RepRight — Live Session
          </span>
        </div>
        <div className="camera-view" id="camView">
          <div className="scanline" />
          <div className="figure-wrap">
            <div className="figure" id="figure">
              <div className="jt j0" />
              <div className="jt j1" />
              <div className="jt j2" />
              <div className="jt j3" />
              <div className="jt j4" />
              <div className="jt j5" />
              <div className="jt j6" />
              <div className="jt j7" />
              <div className="jt j8" />
              <div className="jt j9" />
              <div className="jt j10" />
              <div className="jt j11" />
              <div className="jt j12" />
              <div className="jt j13" />
            </div>
          </div>
          <div className="chips">
            <div className="chip cg">✓ Back straight</div>
            <div className="chip cg">✓ Knee aligned</div>
            <div className="chip cw">⚠ Hips too low</div>
          </div>
          <div className="rep-c">
            🔴 LIVE &nbsp;|&nbsp; Reps: <strong>8</strong>
          </div>
          <div className="acc-b">Accuracy: 94%</div>
        </div>
      </div>
    </div>
  </section>
  <div className="stats">
    <div className="stat">
      <div className="stat-num">Real-Time</div>
      <div className="stat-label">Live Feedback</div>
    </div>
    <div className="stat">
      <div className="stat-num">30+</div>
      <div className="stat-label">Joints Tracked</div>
    </div>
    <div className="stat">
      <div className="stat-num">0</div>
      <div className="stat-label">Wearables Needed</div>
    </div>
    <div className="stat">
      <div className="stat-num">3</div>
      <div className="stat-label">Platforms Supported</div>
    </div>
  </div>
  <section id="features">
    <div className="slabel">Core Features</div>
    <h2>
      Built to keep your form{" "}
      <span style={{ color: "var(--accent)" }}>on point</span>
    </h2>
    <div className="fg">
      <div className="fc">
        <div className="fi ig">🦴</div>
        <h3>Full-Body Skeleton Tracking</h3>
        <p>
          Advanced pose estimation maps 30+ joints across your entire body,
          capturing every movement with precision.
        </p>
      </div>
      <div className="fc">
        <div className="fi ib">⚡</div>
        <h3>Instant Live Feedback</h3>
        <p>
          No waiting. RepRight analyzes your posture frame-by-frame and tells
          you exactly what to fix, the moment it happens.
        </p>
      </div>
      <div className="fc">
        <div className="fi ip">🤖</div>
        <h3>AI-Powered Analysis</h3>
        <p>
          Machine learning models trained on proper form detect deviations and
          provide personalized corrections in real time.
        </p>
      </div>
      <div className="fc">
        <div className="fi ir">🔒</div>
        <h3>Privacy First</h3>
        <p>
          All processing happens on your device. Your camera feed never leaves
          your screen. No cloud uploads, ever.
        </p>
      </div>
      <div className="fc">
        <div className="fi ig">📊</div>
        <h3>Rep Counter &amp; Accuracy Score</h3>
        <p>
          Automatically counts your reps and scores each one, so you can track
          improvement across every session.
        </p>
      </div>
      <div className="fc">
        <div className="fi ib">🏋️</div>
        <h3>Multi-Exercise Support</h3>
        <p>
          Squats, deadlifts, push-ups, lunges and more — RepRight knows the form
          rules for every major exercise.
        </p>
      </div>
    </div>
  </section>
  <section id="how" className="how-bg">
    <div className="slabel">The Process</div>
    <h2>
      Three steps to{" "}
      <span style={{ color: "var(--accent2)" }}>perfect form</span>
    </h2>
    <div className="steps">
      <div className="step">
        <div className="step-n">1</div>
        <h3>Open RepRight</h3>
        <p>
          Launch the app on your laptop, tablet, or phone. No downloads needed —
          works right in your browser.
        </p>
      </div>
      <div className="step">
        <div className="step-n">2</div>
        <h3>Allow Camera</h3>
        <p>
          Grant camera access, position yourself in frame, and select your
          exercise. That's it — you're ready.
        </p>
      </div>
      <div className="step">
        <div className="step-n">3</div>
        <h3>Train &amp; Improve</h3>
        <p>
          RepRight tracks your skeleton in real time and gives you live cues so
          every rep is your best rep.
        </p>
      </div>
    </div>
  </section>
  <section id="devices">
    <div className="slabel">Any Device, Anywhere</div>
    <h2>
      Works on your{" "}
      <span style={{ color: "var(--accent)" }}>everyday gear</span>
    </h2>
    <div className="devs">
      <div className="dcard">
        <div className="di">💻</div>
        <p>Laptop</p>
      </div>
      <div className="dcard">
        <div className="di">📱</div>
        <p>Mobile</p>
      </div>
      <div className="dcard">
        <div className="di">📟</div>
        <p>Tablet</p>
      </div>
    </div>
    <p
      style={{
        textAlign: "center",
        color: "var(--muted)",
        marginTop: "1.5rem",
        fontSize: ".88rem"
      }}
    >
      Just a camera and a browser — that's all you need.
    </p>
  </section>
  <footer>
    <div className="fl">
      Rep<span>Right</span>
    </div>
    <div className="fr">
      <div>
        Built by <a href="#">Asmeet Singh</a>
      </div>
      <div style={{ marginTop: ".25rem" }}>
        © 2026 RepRight. All rights reserved.
      </div>
    </div>
  </footer>
</>
  )
}

export default App
