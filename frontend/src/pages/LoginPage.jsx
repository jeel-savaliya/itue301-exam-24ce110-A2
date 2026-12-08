import React,{useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {api} from '../api';
import {useAuth} from '../AuthContext';
export default function LoginPage(){
  const [register,setRegister]=useState(false),[form,setForm]=useState({name:'',email:'',password:'',phone:''}),[message,setMessage]=useState(''),[busy,setBusy]=useState(false);
  const {login}=useAuth(),navigate=useNavigate();
  const field=(key,type='text',required=true)=><label>{key}<input type={type} required={required} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})}/></label>;
  async function submit(e){e.preventDefault()
    if (register && !form.name.trim()) {
  setMessage("Name is required");
  return;
}

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
  setMessage("Enter a valid email address");
  return;
}

if (form.password.length < 6) {
  setMessage("Password must contain at least 6 characters");
  return;
}

if (register && form.phone && !/^[0-9]{10}$/.test(form.phone)) {
  setMessage("Phone number must contain exactly 10 digits");
  return;
};setBusy(true);setMessage('');try{
    if(register){await api('/auth/register',{method:'POST',body:form});setRegister(false);setMessage('Registration successful. Please log in.');}
    else {const data=await api('/auth/login',{method:'POST',body:{email:form.email,password:form.password}});login(data);navigate(data.role==='agent'?'/agent':'/book');}
  }catch(e){setMessage(e.message);}finally{setBusy(false);}}
  return <section className="auth-layout"><aside className="auth-hero"><span className="eyebrow">SWIFTPARCEL NETWORK</span><div className="hero-art"><span>↗</span><span>▦</span><span>✓</span></div><h2>Every delivery.<br/>Every destination.</h2><p>Book, track and manage your shipments in one secure workspace.</p><div className="hero-features"><span>✓ Live delivery updates</span><span>✓ Transparent parcel charges</span><span>✓ Secure account access</span></div></aside><section className="form auth-form"><span className="eyebrow">YOUR ACCOUNT</span><h1>{register?'Create account':'Welcome to SwiftParcel'}</h1><form onSubmit={submit}>{register&&field('name')}{field('email','email')}{field('password','password')}{register&&field('phone','tel',false)}<button disabled={busy}>{busy?'Please wait…':register?'Register':'Login'}</button></form><p>{message}</p><button className="secondary" onClick={()=>{setRegister(!register);setMessage('');}}>{register?'Already registered? Login':'New customer? Register'}</button></section></section>;
}
