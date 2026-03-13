import React from 'react';
import './App.css';

function App() {
  const info = {
    email: "khangtuanhuynh123456@gmail.com",
    phone: "0908827308",
    fb: "https://www.facebook.com/tunkhanghuynh/",
    ig: "https://www.instagram.com/ht_kh4n9/"
  };

  return (
    <div className="portfolio-container">
      <div className="profile-card">
        <img src="/avatar.jpg" alt="Avatar" className="avatar" />
        <h1 className="name">Huỳnh Tuấn Khang</h1>
        <p className="title">Sinh viên An toàn thông tin | VHU</p>

        <h3 className="section-title">🔍 GIỚI THIỆU</h3>
        <p className="section-content">
          Chào mọi người, mình là Khang. Đam mê Bảo mật và Web Fullstack. 
          Sở thích: Gym, Network Security, VPN.
        </p>

        <h3 className="section-title">📞 LIÊN HỆ</h3>
        <div className="contact-list">
          <div className="contact-item">
            <span className="contact-label">Email:</span>
            <span>{info.email}</span>
          </div>
          <div className="contact-item">
            <span className="contact-label">Điện thoại:</span>
            <span>{info.phone}</span>
          </div>
          <div className="contact-item">
            <span className="contact-label">Social:</span>
            <span>
              <a href={info.fb} target="_blank" rel="noreferrer" className="contact-link">FB</a> | 
              <a href={info.ig} target="_blank" rel="noreferrer" className="contact-link"> IG</a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;