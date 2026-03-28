import React from 'react';
import { MapPin, Sparkles, User, UserPlus } from 'lucide-react';

const relatedPeople = [
  { name: 'Karthik Raja', role: 'Fullstack Dev', distance: '1.2 km', match: '98%', field: 'Software', id: 1 },
  { name: 'Swathi N.', role: 'UI/UX Designer', distance: '3 km', match: '94%', field: 'Design', id: 2 },
  { name: 'Arun Kumar', role: 'Data Analyst', distance: '5 km', match: '91%', field: 'Analytics', id: 3 },
  { name: 'Meena Catering', role: 'Head Chef', distance: '0.5 km', match: '89%', field: 'Food Service', id: 4 }
];

export default function Network() {
  return (
    <div className="page-container fade-in">
      <h2 style={{marginBottom: '8px'}}>Local Network</h2>
      <p className="subtitle" style={{marginBottom: '24px'}}>AI curated professionals in related fields nearby</p>
      
      <div className="network-grid">
        {relatedPeople.map(person => (
          <div key={person.id} className="glass-panel network-card">
            <div className="avatar" style={{display:'flex', alignItems:'center', justifyContent:'center', color:'#0071e3'}}>
              <User size={32} />
            </div>
            <h4>{person.name}</h4>
            <p className="role">{person.role}</p>
            <p className="distance" style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'4px'}}>
              <MapPin size={14} /> {person.distance} away
            </p>
            <div className="match-score" style={{display:'inline-flex', alignItems:'center', gap:'4px'}}>
              <Sparkles size={14} /> {person.match} AI Match
            </div>
            <button className="btn-ai small" onClick={() => alert(`Connection request sent to ${person.name}!`)} style={{marginTop: '12px'}}>
              <UserPlus size={16} /> Connect
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
