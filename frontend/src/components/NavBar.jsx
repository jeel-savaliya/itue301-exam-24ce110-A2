import React from 'react';
import {Link,NavLink,useNavigate} from 'react-router-dom';
import {useAuth} from '../AuthContext';
export default function NavBar(){
  const {token,role,customer,logout}=useAuth(),navigate=useNavigate();
  return <nav><Link className="brand" to="/"><span className="brand-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5"/></svg></span><span>Swift<span className="brand-accent">Parcel</span><small>COURIER NETWORK</small></span></Link>{token?<><div className="navlinks">{role==='agent'?<NavLink to="/agent">Agent workspace</NavLink>:<><NavLink to="/book">Book parcel</NavLink><NavLink to="/my-parcels">My parcels</NavLink></>}</div><div className="account"><span className="avatar">{customer?.name?.[0]?.toUpperCase()||'U'}</span><span className="account-name">{customer?.name}<small>{role}</small></span><button className="logout" onClick={()=>{logout();navigate('/');}}>Sign out</button></div></>:<span className="nav-note">Secure courier booking</span>}</nav>;
}
