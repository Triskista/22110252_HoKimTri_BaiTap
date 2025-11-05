import './App.css'

function App() {
  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1 className="title">Thông Tin Cá Nhân</h1>
          <div className="profile">
            <div className="profile-card">
              <div className="profile-image">
                <div className="avatar">Trí</div>
              </div>
              <div className="profile-info">
                <h2>Họ Tên: Hồ Kim Trí</h2>
                <p className="student-id"><strong>Mã Sinh Viên:</strong> 22110252</p>
                <p className="class"><strong>Lớp:</strong> Các Công Nghệ Phần Mềm Mới MTSE431179 - 03CLC</p>
                <p className="description">
                  Sinh viên ngành CNTT - Đại học Sư Phạm Kỹ Thuật TP.HCM.
                </p>
              </div>
            </div>
            
            <div className="details-section">
              <h3>Thông Tin Chi Tiết</h3>
              <div className="info-grid">
                <div className="info-item">
                  <span className="label">Email:</span>
                  <span className="value">22110252@student.hcmute.edu.vn</span>
                </div>
                <div className="info-item">
                  <span className="label">Sở thích:</span>
                  <span className="value">Lập trình, Phát triển Web</span>
                </div>
                <div className="info-item">
                  <span className="label">Kỹ năng:</span>
                  <span className="value">ReactJS, TypeScript, HTML, CSS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  )
}

export default App

