import "../styles/InstagramLogin.css";

const InstagramLogin = () => {
  return (
    <>
      <div className="page">
        {/* LEFT PHONE SECTION */}
        <div className="phone-section">
          <img
            src="https://media.gcflearnfree.org/content/633d944b3823fb02e84dce55_10_05_2022/Screen%20Shot%202022-10-10%20at%202.28.19%20PM.png"
            alt="Instagram phone"
          />
        </div>

        {/* RIGHT LOGIN SECTION */}
        <div className="login-section">
          <div className="login-card">
            <h1 className="logo">Instagram</h1>

            <input
              type="text"
              placeholder="Phone number, username or email address"
            />
            <input type="password" placeholder="Password" />

            <button className="login-btn">Log in</button>

            <div className="or">
              <span></span>
              <p>OR</p>
              <span></span>
            </div>

            <p className="fb-login">Log in with Facebook</p>
            <p className="forgot">Forgotten your password?</p>
          </div>

          <div className="signup-card">
            Don't have an account? <span>Sign up</span>
          </div>

          <p className="get-app">Get the app.</p>

          <div className="store-buttons">
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.KQ71Y9MnNyrvXymsF7yHWgHaCP?pid=Api&P=0&h=180"
              alt="Google Play"
            />
            <img
              src="https://static.vecteezy.com/system/resources/previews/035/563/715/large_2x/get-it-from-microsoft-store-download-our-app-for-windows-devices-free-vector.jpg"
              alt="Microsoft"
            />
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          Meta · About · Blog · Jobs · Help · API · Privacy · Terms · Locations
          · Instagram Lite · Threads · Contact Uploading and Non-Users · Meta
          Verified
        </p>
      </footer>
    </>
  );
};

export default InstagramLogin;
