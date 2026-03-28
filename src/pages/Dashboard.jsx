import React from 'react';
import { Target, TrendingUp, Activity, Briefcase, Eye, ChevronRight, Zap } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="page-container glass-panel fade-in dashboard-layout">
      
      <div className="dash-header">
        <div className="user-profile">
          <div className="avatar-large">👨‍💻</div>
          <div>
            <h2 style={{fontFamily: 'var(--heading-font)', fontSize: '2rem'}}>Rahul Setup</h2>
            <p className="subtitle">Frontend Developer • Tidel Park Zone</p>
          </div>
        </div>
        <div className="profile-completion">
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
            <span style={{fontSize: '0.85rem', fontWeight: 600}}>Profile Strength</span>
            <span style={{fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600}}>85%</span>
          </div>
          <div className="progress-bar"><div className="progress-fill" style={{width: '85%'}}></div></div>
          <p style={{fontSize: '0.75rem', marginTop: '6px', color: 'var(--text-muted)'}}>Add GitHub link to reach 100%</p>
        </div>
      </div>

      
      <div className="stats-grid triples">
        <div className="stat-card hover-lift">
          <div className="stat-icon-wrapper"><Eye size={20} color="#0071e3" /></div>
          <h4>Profile Views</h4>
          <p className="stat-num">342</p>
          <span className="stat-up" style={{color: '#00b341'}}>
            <TrendingUp size={14} /> +24% this week
          </span>
        </div>
        <div className="stat-card hover-lift">
          <div className="stat-icon-wrapper" style={{background: 'rgba(142, 68, 173, 0.1)'}}><Zap size={20} color="#8e44ad" /></div>
          <h4>AI Matches</h4>
          <p className="stat-num">14</p>
          <span className="stat-up" style={{color: '#8e44ad'}}>
            <TrendingUp size={14} /> 3 Highly Compatible
          </span>
        </div>
        <div className="stat-card hover-lift">
          <div className="stat-icon-wrapper" style={{background: 'rgba(255, 150, 0, 0.1)'}}><Briefcase size={20} color="#ff9900" /></div>
          <h4>Applications</h4>
          <p className="stat-num">5</p>
          <span className="stat-up" style={{color: '#ff9900'}}>
             2 in review
          </span>
        </div>
      </div>
      
      <div className="dash-bottom-grid">
        <div className="active-posts glass-panel-inner">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px'}}>
            <h3 style={{fontFamily: 'var(--heading-font)'}}>Your Active Postings</h3>
            <button className="icon-btn-small">View All</button>
          </div>
          
          <div className="mini-card hover-lift">
            <div style={{flex: 1}}>
              <strong style={{display: 'block', fontSize: '1.05rem'}}>Need a Python Tutor</strong>
              <p style={{fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px'}}>Saravanampatti • ₹400/hr</p>
            </div>
            <span className="badge accent" style={{background: 'rgba(0, 113, 227, 0.1)', color: 'var(--accent)'}}>
              <Target size={14} /> 2 Matches
            </span>
          </div>

          <div className="mini-card hover-lift">
            <div style={{flex: 1}}>
              <strong style={{display: 'block', fontSize: '1.05rem'}}>Looking for UI Designer</strong>
              <p style={{fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px'}}>Remote (Coimbatore) • Contract</p>
            </div>
            <span className="badge">No matches yet</span>
          </div>
        </div>

        <div className="recent-activity glass-panel-inner">
          <h3 style={{fontFamily: 'var(--heading-font)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px'}}>
            <Activity size={18} /> Live Local Activity
          </h3>
          <ul className="timeline">
            <li>
              <div className="timeline-dot"></div>
              <p><strong>RS Puram Resto</strong> viewed your profile <span className="time-ago">10m ago</span></p>
            </li>
            <li>
              <div className="timeline-dot"></div>
              <p>A new <strong>React Developer</strong> role opened in CHIL SEZ <span className="time-ago">1h ago</span></p>
            </li>
            <li>
              <div className="timeline-dot"></div>
              <p>You matched with <strong>Creative Studios Kovai</strong> <span className="time-ago">Yesterday</span></p>
            </li>
          </ul>
        </div>
      </div>

    </div>
  );
}
