import React, { useEffect, useState } from 'react'
import { fetchEntries, approveEntry, rejectEntry } from '../utils/api'

export default function Approval(){
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(false)
  const load = async ()=> {
    setLoading(true)
    try{
      const data = await fetchEntries()
      setEntries(data.filter(d=>d.status==='Pending'))
    }catch(err){ console.error(err) }finally{ setLoading(false) }
  }
  useEffect(()=>{ load() }, [])

  const doApprove = async (id) => {
    await approveEntry(id)
    load()
  }
  const doReject = async (id) => {
    const reason = prompt('Rejection reason:')
    if(reason===null) return
    await rejectEntry(id, reason)
    load()
  }

  return (
    <div className="card">
      <h2>Approval Interface</h2>
      <button onClick={load}>Refresh</button>
      {loading ? <div>Loading...</div> : (
        <div className="pending-list">
          {entries.length===0 && <div>No pending entries</div>}
          {entries.map(e=>(
            <div key={e.id} className="pending-card">
              <div><strong>{e.name}</strong> — ${Number(e.amount).toFixed(2)}</div>
              <div className="actions">
                <button onClick={()=>doApprove(e.id)} className="approve">Approve</button>
                <button onClick={()=>doReject(e.id)} className="reject">Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
