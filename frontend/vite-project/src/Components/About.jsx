import React from 'react';
import './About.css';

export default function About() {
  return (
    <div className="about-container">
      <div className="about-card">
        <h2>About TodoApp</h2>
        <p className="subtitle">Your ultimate daily task manager</p>
        
        <div className="features-section">
          <h3>Key Features</h3>
          <ul>
            <li>📝 Quickly add and organize your daily tasks</li>
            <li>🔄 Edit and update tasks on the go</li>
            <li>❌ Delete tasks once they are completed</li>
            <li>🔒 Secure login and account management</li>
          </ul>
        </div>

        <div className="creator-section">
          <h3>Developed By</h3>
          <p className="creator-name">Khushi</p>
          <p className="creator-title">MERN Stack Developer</p>
        </div>
      </div>
    </div>
  );
}
