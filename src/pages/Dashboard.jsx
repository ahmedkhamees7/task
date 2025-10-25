import React, { useEffect, useState } from 'react'
import { fetchEntries } from '../utils/api'

export default function Dashboard(){
  const [entries, setEntries] = useState([])
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(false)
  const load = async ()=> {
    setLoading(true)
    try{
      const data = await fetchEntries()
      setEntries(data)
    }catch(err){
      console.error(err)
    }finally{ setLoading(false) }
  }
  useEffect(()=>{ load() }, [])

  const filtered = filter === 'All' ? entries : entries.filter(e=>e.status===filter)
  const totalAmount = entries.reduce((s,e)=> s + Number(e.amount || 0), 0)

  return (
    <div className="card">
      <h2>Dashboard</h2>
      <div className="stats">
        <div>Total: {entries.length}</div>
        <div>Sum: ${totalAmount.toFixed(2)}</div>
        <div>Pending: {entries.filter(e=>e.status==='Pending').length}</div>
      </div>
      <div className="controls">
        <label>Filter:
          <select value={filter} onChange={e=>setFilter(e.target.value)}>
            <option>All</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
        </label>
        <button onClick={load}>Refresh</button>
      </div>
      {loading ? <div>Loading...</div> : (
        <table className="entries">
          <thead><tr><th>Name</th><th>Amount</th><th>Fee</th><th>Total</th><th>Status</th></tr></thead>
          <tbody>
            {filtered.map(e=>(
              <tr key={e.id}>
                <td>{e.name}</td>
                <td>${Number(e.amount).toFixed(2)}</td>
                <td>${e.fee}</td>
                <td>${e.total}</td>
                <td className={e.status.toLowerCase()}>{e.status}</td>
              </tr>
            ))}
            {filtered.length===0 && <tr><td colSpan="5">No entries</td></tr>}
          </tbody>
        </table>
      )}
    </div>
  )
}
