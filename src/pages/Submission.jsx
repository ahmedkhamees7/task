import React, { useState } from 'react'
import { createEntry } from '../utils/api'

export default function Submission(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState(null)
  const parsed = parseFloat(amount) || 0
  const fee = +(parsed * 0.05).toFixed(2)
  const total = +(parsed + fee).toFixed(2)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if(!name || !email || parsed <= 0){
      setMessage({type:'error', text:'Please fill valid values'})
      return
    }
    try{
      await createEntry({ name, email, amount: parsed })
      setMessage({type:'success', text:'Submitted successfully'})
      setName(''); setEmail(''); setAmount('')
    }catch(err){
      setMessage({type:'error', text: err.message})
    }
  }

  return (
    <div className="card">
      <h2>Submission Form</h2>
      {message && <div className={`msg ${message.type}`}>{message.text}</div>}
      <form onSubmit={handleSubmit}>
        <label>Name<input value={name} onChange={e=>setName(e.target.value)} /></label>
        <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} /></label>
        <label>Amount<input value={amount} onChange={e=>setAmount(e.target.value)} type="number" /></label>
        <div className="preview">Fee: ${fee.toFixed(2)} — Total: ${total.toFixed(2)}</div>
        <div className="row">
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  )
}
