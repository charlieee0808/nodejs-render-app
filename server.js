const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public folder
app.use(express.static('public'));

// Your personal information
const studentInfo = {
  fullName: "John Charlie Aquino",
  classSection: "NT 4101",
  quote: "Not all the plans we laid out for our future work out right away, but we should not stop reaching for it, however we must work hard for it.",
  imageUrl: "/images/charlie.jpg" // Change to your actual image filename
};

// Root route - displays student information
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Student Info</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          margin: 0;
          padding: 0;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #ffb3d9 0%, #d4a5e8 50%, #b19cd9 100%);
          color: #5a4570;
        }
        .card {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(10px);
          border-radius: 15px;
          padding: 30px;
          box-shadow: 0 8px 32px 0 rgba(138, 99, 162, 0.2);
          max-width: 700px;
          width: 90%;
          display: flex;
          gap: 30px;
          align-items: flex-start;
        }
        .profile-section {
          flex-shrink: 0;
        }
        .profile-image {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid #b39ddb;
        }
        .content-section {
          flex: 1;
        }
        h1 { 
          margin-top: 0;
          color: #7b5ba1;
        }
        .info { 
          margin: 15px 0;
          color: #5a4570;
        }
        .quote {
          font-style: italic;
          border-left: 4px solid #b39ddb;
          padding-left: 15px;
          margin-top: 20px;
          color: #6a5280;
        }
        
        /* Responsive design for mobile */
        @media (max-width: 600px) {
          .card {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .quote {
            text-align: left;
          }
        }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="profile-section">
          <img src="${studentInfo.imageUrl}" alt="Profile Photo" class="profile-image">
        </div>
        <div class="content-section">
          <h1>Student Information</h1>
          <div class="info"><strong>Name:</strong> ${studentInfo.fullName}</div>
          <div class="info"><strong>Class Section:</strong> ${studentInfo.classSection}</div>
          <div class="quote">"${studentInfo.quote}"</div>
        </div>
      </div>
    </body>
    </html>
  `);
});

// API endpoint (optional - for testing)
app.get('/api/info', (req, res) => {
  res.json(studentInfo);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});