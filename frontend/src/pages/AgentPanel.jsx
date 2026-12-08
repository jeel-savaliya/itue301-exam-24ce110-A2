import React,{useState} from 'react';
import {api} from '../api';
import {useAuth} from '../AuthContext';
export default function AgentPanel(){
  const {token,logout}=useAuth();
  const [id,setId]=useState(''),[status,setStatus]=useState('in-transit'),[message,setMessage]=useState('');
  async function update(e){e.preventDefault()
    if (!/^SP[A-F0-9]{32}$/.test(id.trim())) {
  setMessage("Enter a valid tracking ID");
  return;
}

if (!["in-transit", "out-for-delivery", "delivered"].includes(status)) {
  setMessage("Invalid parcel status");
  return;
};try{const p=await api('/parcels/'+encodeURIComponent(id)+'/status',{method:'PATCH',token,body:{status}});setMessage('Updated: '+p.status);}catch(e){if(e.status===401)logout();else setMessage(e.message);}}
  return <section className="booking-layout"><header className="page-heading"><div><span className="eyebrow">DELIVERY OPERATIONS</span><h1>Agent workspace</h1><p>Update parcel delivery status in sequence.</p></div></header><div className="booking-grid"><section className="form"><h2>Update shipment</h2><form onSubmit={update}><label>Tracking ID<input required value={id} onChange={e=>setId(e.target.value)}/></label><label>Next status<select value={status} onChange={e=>setStatus(e.target.value)}>{['in-transit','out-for-delivery','delivered'].map(s=><option key={s}>{s}</option>)}</select></label><button>Update status</button></form><p className="message">{message}</p></section><aside className="summary"><span className="eyebrow">WORKFLOW</span><h2>Delivery stages</h2><ol className="workflow">{["Booked","In transit","Out for delivery","Delivered"].map((s,i)=><li key={s}><span>{i+1}</span>{s}</li>)}</ol><p className="summary-tip">A parcel can only move one stage forward at a time.</p></aside></div></section>;
}
