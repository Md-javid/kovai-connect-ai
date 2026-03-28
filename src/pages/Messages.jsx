import React, { useState } from 'react';
import { MessageSquare, ArrowLeft, Send } from 'lucide-react';

const mockChats = [
  { id: 1, name: 'Suresh (Shop Vacancy)', msg: 'Hi, are you still available to help with billing tomorrow?', time: '10m ago' },
  { id: 2, name: 'RS Puram Resto', msg: 'Yes, we are looking for a Head Chef immediately. Can we speak?', time: '1h ago' },
  { id: 3, name: 'Tidel Park Hr', msg: 'Your Vite/React skills are impressive. Let us schedule a call.', time: '1d ago' }
];

export default function Messages() {
  const [activeChat, setActiveChat] = useState(null);
  
  return (
    <div className="page-container glass-panel messages-container fade-in">
      {!activeChat ? (
        <div className="chat-list">
          <h2 style={{marginBottom: '20px'}}>Local Inbox</h2>
          {mockChats.map(chat => (
             <div key={chat.id} className="chat-preview" onClick={() => setActiveChat(chat)}>
               <div className="avatar" style={{display:'flex', alignItems:'center', justifyContent:'center', color:'#0071e3', fontSize: '1rem', height: '48px', width: '48px', borderRadius: '50%', background: 'white'}}>
                 <MessageSquare size={24} />
               </div>
               <div className="chat-info" style={{flex: 1}}>
                 <h4>{chat.name}</h4>
                 <p>{chat.msg}</p>
                 <small>{chat.time}</small>
               </div>
             </div>
          ))}
        </div>
      ) : (
        <div className="chat-window fade-in" style={{height:'100%', display:'flex', flexDirection:'column'}}>
           <button className="btn-back" onClick={() => setActiveChat(null)} style={{display:'flex', alignItems:'center', gap:'4px'}}>
             <ArrowLeft size={16} /> Back to Inbox
           </button>
           <h3 style={{paddingBottom: '16px', borderBottom: '1px solid rgba(0,0,0,0.1)'}}>{activeChat.name}</h3>
           
           <div className="chat-history">
              <div className="msg incoming">{activeChat.msg}</div>
           </div>
           
           <div className="chat-input-area">
              <input type="text" placeholder="Type a message..." className="input-field" />
              <button className="btn-send" style={{display:'flex', alignItems:'center', gap:'8px', justifyContent:'center'}}>
                <Send size={16} /> Send
              </button>
           </div>
        </div>
      )}
    </div>
  );
}
