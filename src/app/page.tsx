'use client';
import { useState } from 'react';

const bg = '#0d0d0d';
const gold = '#C9A84C';
const text = '#f0f0f0';

function ClientView() {
  const [show, setShow] = useState(false);
  return (
    <div style={{padding: '20px'}}>
      <h2 style={{color: gold, fontSize: '24px', marginBottom: '16px'}}>Client Dashboard</h2>
      <button
        onClick={() => setShow(!show)}
        style={{backgroundColor: gold, color: bg, padding: '12px 24px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold'}}
      >
        {show ? 'Cancel' : 'Book Appointment'}
      </button>
      {show && (
        <div style={{marginTop: '20px', padding: '20px', border: `1px solid ${gold}`, borderRadius: '8px'}}>
          <p style={{color: gold, marginBottom: '8px'}}>Service:</p>
          <select style={{width: '100%', padding: '10px', backgroundColor: '#1a1a1a', color: text, border: `1px solid ${gold}`, borderRadius: '8px', marginBottom: '16px'}}>
            <option>Haircut</option>
            <option>Manicure</option>
            <option>Hair Color</option>
          </select>
          <p style={{color: gold, marginBottom: '8px'}}>Date:</p>
          <input type="date" style={{width: '100%', padding: '10px', backgroundColor: '#1a1a1a', color: text, border: `1px solid ${gold}`, borderRadius: '8px', marginBottom: '16px'}} />
          <button style={{backgroundColor: gold, color: bg, padding: '12px', borderRadius: '8px', border: 'none', cursor: 'pointer', width: '100%', fontSize: '16px', fontWeight: 'bold'}}>
            Confirm Booking
          </button>
        </div>
      )}
    </div>
  );
}

function MasterView() {
  return (
    <div style={{padding: '20px'}}>
      <h2 style={{color: gold, fontSize: '24px', marginBottom: '16px'}}>Master Dashboard</h2>
      <div style={{border: `1px solid ${gold}`, borderRadius: '8px', padding: '16px', marginBottom: '16px'}}>
        <h3 style={{color: gold, marginBottom: '8px'}}>Today Schedule</h3>
        <p style={{color: text}}>10:00 - Anna - Haircut</p>
        <p style={{color: text, marginTop: '8px'}}>12:00 - Maria - Manicure</p>
        <p style={{color: text, marginTop: '8px'}}>15:00 - Elena - Hair Color</p>
      </div>
      <div style={{border: `1px solid ${gold}`, borderRadius: '8px', padding: '16px'}}>
        <h3 style={{color: gold, marginBottom: '8px'}}>My Clients</h3>
        <p style={{color: text}}>Total: 24 clients</p>
      </div>
    </div>
  );
}

function AdminView() {
  return (
    <div style={{padding: '20px'}}>
      <h2 style={{color: gold, fontSize: '24px', marginBottom: '16px'}}>Admin Panel</h2>
      <div style={{border: `1px solid ${gold}`, borderRadius: '8px', padding: '16px', marginBottom: '16px'}}>
        <h3 style={{color: gold, marginBottom: '8px'}}>Masters</h3>
        <p style={{color: text}}>Anna, Maria, Elena</p>
      </div>
      <div style={{border: `1px solid ${gold}`, borderRadius: '8px', padding: '16px'}}>
        <h3 style={{color: gold, marginBottom: '8px'}}>Today Bookings</h3>
        <p style={{color: text}}>12 appointments today</p>
      </div>
    </div>
  );
}

function OwnerView() {
  return (
    <div style={{padding: '20px'}}>
      <h2 style={{color: gold, fontSize: '24px', marginBottom: '16px'}}>Owner Dashboard</h2>
      <div style={{border: `1px solid ${gold}`, borderRadius: '8px', padding: '16px', marginBottom: '16px'}}>
        <h3 style={{color: gold, marginBottom: '8px'}}>Revenue This Month</h3>
        <p style={{color: gold, fontSize: '32px', fontWeight: 'bold'}}>₪ 12,450</p>
      </div>
      <div style={{border: `1px solid ${gold}`, borderRadius: '8px', padding: '16px'}}>
        <h3 style={{color: gold, marginBottom: '8px'}}>Statistics</h3>
        <p style={{color: text}}>Total clients: 156</p>
        <p style={{color: text, marginTop: '8px'}}>This month: 48</p>
      </div>
    </div>
  );
}

export default function Page() {
  const [role, setRole] = useState('client');
  const tabs = [
    {id: 'client', label: 'Client'},
    {id: 'master', label: 'Master'},
    {id: 'admin', label: 'Admin'},
    {id: 'owner', label: 'Owner'},
  ];
  return (
    <div style={{backgroundColor: bg, minHeight: '100vh', color: text}}>
      <h1 style={{color: gold, textAlign: 'center', padding: '24px', fontSize: '28px', fontWeight: 'bold'}}>
        Luxury Salon
      </h1>
      <div style={{display: 'flex', borderBottom: `2px solid ${gold}`}}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setRole(tab.id)}
            style={{
              flex: 1,
              padding: '14px',
              backgroundColor: role === tab.id ? gold : 'transparent',
              color: role === tab.id ? bg : gold,
              border: 'none',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>
        {role === 'client' && <ClientView />}
        {role === 'master' && <MasterView />}
        {role === 'admin' && <AdminView />}
        {role === 'owner' && <OwnerView />}
      </div>
    </div>
  );
}