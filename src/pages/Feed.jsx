import React, { useState } from 'react';
import { MapPin, Sparkles, Target, Search, SlidersHorizontal, ArrowRight } from 'lucide-react';

const MOCK_JOBS = [
  {
    id: 1, type: "Tech",
    title: "Senior React Developer",
    salary: "₹10-15 Lakhs / yr",
    location: "Tidel Park, Coimbatore",
    desc: "Looking for an expert to build high-performance web apps. Must know Vite & Tailwind.",
    tags: ["React", "Fullstack", "Tech"],
    aiMatch: { name: "Rahul S.", reason: "Your 5yrs React experience exactly matches their core requirement." }
  },
  {
    id: 2, type: "Hospitality",
    title: "Head Chef - South Indian",
    salary: "₹50,000 / mo",
    location: "RS Puram, Coimbatore",
    desc: "Needed urgently for a premium restaurant. Expertise in local Kongu cuisine required.",
    tags: ["Cooking", "Chef", "Full-time"],
    aiMatch: { name: "Meena Catering", reason: "Meena specializes in Kongu cuisine and recently managed a restaurant nearby." }
  },
  {
    id: 3, type: "Gig",
    title: "Wedding Catering Staff (10)",
    salary: "₹800 / day + Meals",
    location: "Codissia, Peelamedu",
    desc: "Need 10 energetic people for serving dinner at a 1000-pax reception this Sunday.",
    tags: ["Gig", "Event", "Catering"],
    aiMatch: { name: "Priya & Team", reason: "Priya leads a mobile group of gig workers in Peelamedu ready for weekend events." }
  },
  {
    id: 4, type: "Retail",
    title: "Boutique Shop Assistant",
    salary: "₹300 / day",
    location: "Cross Cut Road, Gandhipuram",
    desc: "Help with inventory sorting and customer billing for a busy textile shop on weekends.",
    tags: ["Retail", "Daily Wage", "Help"],
    aiMatch: { name: "Suresh K.", reason: "Suresh lives 2km away from Gandhipuram and has prior retail billing experience." }
  },
  {
    id: 5, type: "Tech",
    title: "Python Data Engineer",
    salary: "₹8-12 Lakhs / yr",
    location: "CHIL SEZ, Saravanampatti",
    desc: "Join our fast-growing AI startup. Experience in working with large datasets and AWS.",
    tags: ["Python", "Data", "AWS"],
    aiMatch: { name: "Anitha V.", reason: "Anitha has 3 years AWS Data Engineering experience matching your exact stack." }
  },
  {
    id: 6, type: "Design",
    title: "UI/UX Product Designer",
    salary: "₹50 - 70k / mo",
    location: "Race Course (Hybrid)",
    desc: "Design beautiful fintech mobile applications. Figma expertise is mandatory.",
    tags: ["Figma", "Design", "Fintech"],
    aiMatch: { name: "Creative Studios Kovai", reason: "They have a local team of 3 designers proficient in Figma fintech structures." }
  },
  {
    id: 7, type: "Education",
    title: "Part-time Math Tutor",
    salary: "₹400 / hr",
    location: "Vadavalli",
    desc: "Looking for an enthusiastic tutor for 10th standard CBSE Math.",
    tags: ["Tutor", "Education", "Part-time"],
    aiMatch: { name: "Karthi R.", reason: "Karthi is a college student in Vadavalli offering excellent evening tutoring." }
  },
  {
    id: 8, type: "Retail",
    title: "Cafe Barista",
    salary: "₹15,000 / mo",
    location: "Saibaba Colony",
    desc: "Experienced barista for a new aesthetic cafe. Latte art skills preferred.",
    tags: ["Cafe", "Barista", "Full-time"],
    aiMatch: { name: "Arjun Coffee Co.", reason: "Arjun trained as a barista in Bangalore and just moved to Saibaba Colony." }
  }
];

const FILTERS = ["All", "Tech", "Gig", "Hospitality", "Retail", "Design", "Education"];

function JobCard({ job, delayIndex }) {
  const [matched, setMatched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleMatch = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setMatched(true);
    }, 800); 
  };

  return (
    <div className="card glass-panel fade-in-stagger" style={{ animationDelay: `${delayIndex * 0.1}s` }}>
      <div className="card-header">
        <h3 className="job-title">{job.title}</h3>
        <span className="job-salary">{job.salary}</span>
      </div>
      <div className="job-location">
        <MapPin size={16} /> {job.location}
      </div>
      <p className="job-desc">{job.desc}</p>
      
      <div className="badges">
        {job.tags.map(t => <span key={t} className="badge">{t}</span>)}
      </div>

      {!matched ? (
        <button className="btn-ai" onClick={handleMatch} disabled={loading}>
          <Sparkles size={18} /> {loading ? "Analyzing local network..." : "Spark AI Match"}
        </button>
      ) : (
        <div className="ai-reason fade-in">
          <strong>Perfect Match: {job.aiMatch.name}</strong>
          <p>{job.aiMatch.reason}</p>
          <button className="btn-ai small" onClick={() => alert('Introduction Triggered!')} style={{marginTop: '12px', background: 'var(--text-main)', color: 'white'}}>
            Request Introduction <ArrowRight size={14} style={{marginLeft:'4px'}}/>
          </button>
        </div>
      )}
    </div>
  );
}

export default function Feed() {
  const [postTitle, setPostTitle] = useState('');
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredJobs = activeFilter === "All" 
    ? MOCK_JOBS 
    : MOCK_JOBS.filter(j => j.type === activeFilter);

  return (
    <div style={{paddingBottom: '20px'}}>
      
      {/* Search and Filters Array */}
      <div className="discovery-header glass-panel fade-in">
        <div className="search-bar">
          <Search size={18} color="var(--text-muted)" />
          <input type="text" placeholder="Search roles, skills, or specific areas in Coimbatore..." />
          <button className="icon-btn"><SlidersHorizontal size={18}/></button>
        </div>
        
        <div className="filter-chips">
          {FILTERS.map(f => (
            <button 
              key={f} 
              className={`chip ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="create-post glass-panel card fade-in" style={{marginBottom: '32px', marginTop: '24px'}}>
        <h2 style={{marginBottom: '8px', fontFamily: 'var(--heading-font)'}}>Need something else?</h2>
        <p className="subtitle" style={{marginBottom: '16px', fontSize: '0.9rem'}}>Describe exactly what skills or help you need locally.</p>
        <div style={{display:'flex', gap:'12px'}}>
          <input 
            type="text" 
            placeholder="e.g. Need a UI Designer for a 2-week contract..." 
            className="input-field"
            value={postTitle}
            onChange={(e) => setPostTitle(e.target.value)}
            style={{marginBottom: 0}}
          />
          <button className="btn-ai" onClick={() => {
            alert("AI is categorizing your post and pinging best matches locally!");
            setPostTitle('');
          }} style={{width: 'auto', padding: '0 24px'}}>
            <Target size={18} /> Post
          </button>
        </div>
      </div>

      <div className="feed-header fade-in">
        <h3 style={{fontFamily: 'var(--heading-font)', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <span>Top Opportunities for You</span>
          <span style={{fontSize: '0.9rem', color: 'var(--accent)', fontWeight: '600', cursor: 'pointer'}}>View Map</span>
        </h3>
      </div>

      <div className="feed grid-feed">
        {filteredJobs.map((job, idx) => (
          <JobCard key={job.id} job={job} delayIndex={idx} />
        ))}
      </div>
    </div>
  );
}
