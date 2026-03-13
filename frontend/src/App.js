import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Đảm bảo Khang đã cài axios (npm install axios)
import './App.css';

function App() {
  const [status, setStatus] = useState("Đang kiểm tra kết nối...");

  // ĐỊA CHỈ BACKEND CỦA KHANG TRÊN RENDER
  const BACKEND_URL = "https://webcanhan-blc4.onrender.com";

  const contactInfo = {
    email: "khangtuanhuynh123456@gmail.com", 
    phone: "0908827308",
    facebook: "https://www.facebook.com/tunkhanghuynh/",
    instagram: "https://www.instagram.com/ht_kh4n9/"
  };

  // Hàm kiểm tra kết nối khi vừa vào trang
  useEffect(() => {
    axios.get(BACKEND_URL)
      .then(res => setStatus("✅ Đã kết nối với Database!"))
      .catch(err => setStatus("❌ Chưa kết nối được Backend."));
  }, []);

  return (
    <div className="portfolio-container">
      <div className="profile-card">
        
        <header className="profile-header">
          <div className="avatar-wrapper">
            <img src="/avatar.jpg" alt="Huỳnh Tuấn Khang" className="avatar" />
          </div>
          <h1 className="name">Huỳnh Tuấn Khang</h1>
          <p className="title">Sinh viên An toàn thông tin | VHU</p>
          
          {/* Dòng trạng thái kết nối Backend */}
          <p style={{ fontSize: '0.8rem', color: status.includes('✅') ? '#4caf50' : '#ff5252' }}>
            {status}
          </p>
        </header>

        <section>
          <h3 className="section-title">🔍 Giới thiệu</h3>
          <p className="section-content">
            Chào mọi người, mình là Khang. Đam mê Bảo mật mạng và Web Fullstack. 
            Sở thích: Gym, Network Security, VPN.
          </p>
        </section>
        
        <section>
          <h3 className="section-title">📞 Liên hệ</h3>
          <ul className="contact-list">
            <li className="contact-item">
              <span className="contact-label">📧 Email:</span>
              <span className="contact-value">{contactInfo.email}</span>
            </li>
            <li className="contact-item">
              <span className="contact-label">📱 Điện thoại:</span>
              <span className="contact-value">{contactInfo.phone}</span>
            </li>
            <li className="contact-item">
              <span className="contact-label">🌐 Social:</span>
              <span className="contact-value">
                <a href={contactInfo.facebook} target="_blank" rel="noreferrer" className="contact-link">Facebook</a>
                {" | "}
                <a href={contactInfo.instagram} target="_blank" rel="noreferrer" className="contact-link">Instagram</a>
              </span>
            </li>
          </ul>
        </section>

      </div>
      <footer className="portfolio-footer">© 2026 - Designed by Huỳnh Tuấn Khang</footer>
    </div>
  );
}

export default App;