import React,{useState,useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import {api} from '../api';
import {useAuth} from '../AuthContext';
export default function BookParcelPage(){
  const {token,logout}=useAuth(),navigate=useNavigate();
  const [hubs,setHubs]=useState([]),[hub,setHub]=useState(''),[city,setCity]=useState(''),[weight,setWeight]=useState(''),[service,setService]=useState('standard'),[loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
  const estimate=Math.round((50+20*Number(weight))*(service==='express'?1.5:1));
  useEffect(()=>{api('/hubs').then(setHubs).catch(e=>setMessage(e.message)).finally(()=>setLoading(false));},[]);
  async function book(e){e.preventDefault()
    if (!hub) {
  setMessage("Please select an origin hub");
  return;
}

if (!city.trim()) {
  setMessage("Destination city is required");
  return;
}

if (!weight || !Number.isFinite(Number(weight)) ||
    Number(weight) < 0.1 || Number(weight) > 30) {
  setMessage("Weight must be between 0.1 and 30 kg");
  return;
}

if (!["standard", "express"].includes(service)) {
  setMessage("Invalid service type");
  return;
};setBusy(true);setMessage('');try{
    const p=await api('/parcels',{method:'POST',token,body:{originHubId:hub,destinationCity:city,weightKg:Number(weight),serviceType:service}});
    setMessage('Booked! Tracking ID: '+p.trackingId);
  }catch(e){if(e.status===401){logout();navigate('/');}else setMessage(e.message);}finally{setBusy(false);}}
  return <section className="booking-layout"><header className="page-heading"><div><span className="eyebrow">NEW SHIPMENT</span><h1>Book a parcel</h1><p>Enter your shipment details to get started.</p></div></header><div className="booking-grid"><section className="form"><h2>Shipment details</h2>{loading?<p>Loading hubs…</p>:<form onSubmit={book}><label>Origin hub<select required value={hub} onChange={e=>setHub(e.target.value)}><option value="">Select a hub</option>{hubs.map(h=><option key={h._id} value={h._id} disabled={!h.isOperational}>{h.name} — {h.city}{!h.isOperational?' (closed)':''}</option>)}</select></label><label>Destination city<input required value={city} onChange={e=>setCity(e.target.value)}/></label><label>Weight (kg)<input type="number" min="0.1" max="30" step="0.1" required value={weight} onChange={e=>setWeight(e.target.value)}/></label><label>Service type<select value={service} onChange={e=>setService(e.target.value)}><option value="standard">Standard</option><option value="express">Express</option></select></label><button disabled={busy}>{busy?'Booking…':'Book parcel'}</button></form>}<p className="message">{message}</p></section><aside className="summary"><span className="eyebrow">PRICE SUMMARY</span><h2>Estimated charge</h2><div className="estimate">₹{estimate}</div><div className="summary-row"><span>Base charge</span><strong>₹50</strong></div><div className="summary-row"><span>Weight charge</span><strong>₹{20*Number(weight)}</strong></div><div className="summary-row"><span>Service</span><strong>{service}</strong></div><div className="summary-row"><span>Multiplier</span><strong>{service==="express"?"1.5×":"1×"}</strong></div><p className="summary-tip">Final charge is calculated securely by the server when you book.</p></aside></div></section>;
}
