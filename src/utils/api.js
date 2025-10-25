const API_BASE = 'http://localhost:5000/api/entries';

export async function fetchEntries(){
  const res = await fetch(API_BASE);
  if(!res.ok) throw new Error('Failed fetching entries');
  return res.json();
}

export async function createEntry(payload){
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(payload)
  });
  if(!res.ok) throw new Error('Failed creating entry');
  return res.json();
}

export async function approveEntry(id){
  const res = await fetch(`${API_BASE}/${id}/approve`, { method: 'PUT' });
  if(!res.ok) throw new Error('Approve failed');
  return res.json();
}

export async function rejectEntry(id, reason){
  const res = await fetch(`${API_BASE}/${id}/reject`, {
    method: 'PUT',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ reason })
  });
  if(!res.ok) throw new Error('Reject failed');
  return res.json();
}
