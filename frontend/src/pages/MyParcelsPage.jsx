import React,{useState,useEffect} from 'react';
import {useNavigate} from 'react-router-dom';
import {api} from '../api';
import {useAuth} from '../AuthContext';
import ParcelCard from '../components/ParcelCard';
export default function MyParcelsPage(){
  const {token,logout}=useAuth(),navigate=useNavigate();
  const [parcels,setParcels]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(''),[filter,setFilter]=useState('All');
  useEffect(()=>{
    let active=true;
    api('/parcels/my',{token}).then(data=>{if(active)setParcels(data);}).catch(e=>{if(!active)return;if(e.status===401){logout();navigate('/');}else setError('Unable to load your parcels. Please try again.');}).finally(()=>{if(active)setLoading(false);});
    return ()=>{active=false;};
  },[token,logout,navigate]);
  async function cancel(id){try{const updated=await api('/parcels/'+id+'/cancel',{method:'PATCH',token});setParcels(previous=>previous.map(p=>p.trackingId===id?updated:p));}catch(e){if(e.status===401){logout();navigate('/');}else setError(e.message);}}
  const visible=parcels.filter(p=>filter==='All'||p.status===filter);
  const active=parcels.filter(p=>['booked','in-transit','out-for-delivery'].includes(p.status)).length;
  const delivered=parcels.filter(p=>p.status==='delivered').length;
  return <section className="dashboard"><header className="page-heading"><div><span className="eyebrow">SHIPMENT OVERVIEW</span><h1>My parcels</h1><p>Track every delivery, all in one place.</p></div><button onClick={()=>navigate('/book')}>+ Book new parcel</button></header><div className="stats">{[['Total parcels',parcels.length,'▦'],['Active shipments',active,'↗'],['Delivered',delivered,'✓']].map(([label,count,symbol])=><div className="stat" key={label}><div className="stat-icon">{symbol}</div><div><small>{label}</small><strong>{loading?'—':count}</strong></div></div>)}</div><div className="line section-heading"><div><h2>Shipment history</h2><p>{visible.length} parcels shown</p></div><label className="filter">Filter by status<select aria-label="Status filter" value={filter} onChange={e=>setFilter(e.target.value)}>{['All','booked','in-transit','out-for-delivery','delivered','cancelled'].map(s=><option key={s}>{s}</option>)}</select></label></div>{loading?<div className="empty">Loading your parcels…</div>:<>{error&&<p role="alert" className="error-message">{error}</p>}<div className="grid">{visible.map(p=><ParcelCard key={p.trackingId} {...p} onCancel={cancel}/>)}</div>{!visible.length&&!error&&<div className="empty"><h3>No matching parcels</h3><p>Try a different status filter.</p></div>}</>}</section>;
}
