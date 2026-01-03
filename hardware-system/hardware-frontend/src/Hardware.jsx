import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios'

const API_BASE = 'http://localhost:4000/api'

function ConditionBadge({ condition }){
  const colors = { Dry: '#f97316', Optimal: '#10b981', Excess: '#ef4444', Unknown: '#6b7280' }
  return <span style={{padding:'4px 8px', background:colors[condition] || colors.Unknown, color:'white', borderRadius:6}}>{condition||'Unknown'}</span>
}

export default function Hardware(){
  const [connected, setConnected] = useState(false)
  const [moisture, setMoisture] = useState(null)
  const [condition, setCondition] = useState('Unknown')
  const [lastTs, setLastTs] = useState(null)

  const [crop, setCrop] = useState('Tomato')
  const [soilType, setSoilType] = useState('Loamy')
  const [location, setLocation] = useState('Field A')

  const [conversationId, setConversationId] = useState(null)
  const [messages, setMessages] = useState([])
  const [nextQuestion, setNextQuestion] = useState(null)
  const [answerText, setAnswerText] = useState('')

  const pollingRef = useRef(null)

  useEffect(()=>{
    fetchLatest()
    pollingRef.current = setInterval(fetchLatest, 3000)
    return ()=> clearInterval(pollingRef.current)
  },[])

  async function fetchLatest(){
    try{
      const res = await axios.get(`${API_BASE}/latest`)
      if (res.data.connected){
        setConnected(true)
        setMoisture(res.data.moisture)
        setCondition(res.data.condition)
        setLastTs(new Date(res.data.timestamp))
      } else {
        setConnected(false)
        setMoisture(null)
        setCondition('Unknown')
      }
    }catch(err){
      setConnected(false)
    }
  }

  function appendMessage(msg){
    setMessages(prev => [...prev, msg])
  }

  async function startAnalysis(e){
    e.preventDefault()
    setMessages([])
    setConversationId(null)
    setNextQuestion(null)
    try{
      const res = await axios.post(`${API_BASE}/analyze`, { crop, soilType, location })
      setConversationId(res.data.conversationId)
      appendMessage({ role:'ai', text: res.data.initial })
      if (res.data.nextQuestion) {
        appendMessage({ role:'ai', text: res.data.nextQuestion })
        setNextQuestion(res.data.nextQuestion)
      }
    }catch(err){
      appendMessage({ role:'ai', text: 'Error starting analysis' })
    }
  }

  async function sendAnswer(e){
    e.preventDefault()
    if (!conversationId) return
    appendMessage({ role:'user', text: answerText })
    setAnswerText('')
    try{
      const res = await axios.post(`${API_BASE}/answer`, { conversationId, answer: answerText })
      if (res.data.nextQuestion){
        appendMessage({ role:'ai', text: res.data.nextQuestion })
        setNextQuestion(res.data.nextQuestion)
      } else if (res.data.final){
        appendMessage({ role:'ai', text: res.data.final })
        setConversationId(null)
        setNextQuestion(null)
      }
    }catch(err){
      appendMessage({ role:'ai', text: 'Error sending answer' })
    }
  }

  return (
    <div style={{display:'grid',gridTemplateColumns:'360px 1fr', gap:20}}>
      <div style={{border:'1px solid #e5e7eb', padding:12, borderRadius:8}}>
        <h3>Sensor</h3>
        <p>Connection: <strong>{connected? 'Connected' : 'Not Connected'}</strong></p>
        <p>Live moisture: <strong>{moisture ?? '—'}</strong></p>
        <p>Condition: <ConditionBadge condition={condition} /></p>
        <p style={{fontSize:12,color:'#6b7280'}}>Last update: {lastTs ? lastTs.toLocaleTimeString() : '—'}</p>

        <hr />

        <h3>Contact Soil Expert</h3>
        <form onSubmit={startAnalysis}>
          <label>Crop name<br/>
            <input value={crop} onChange={(e)=>setCrop(e.target.value)} required style={{width:'100%'}} />
          </label>
          <br/>
          <label>Soil type<br/>
            <input value={soilType} onChange={(e)=>setSoilType(e.target.value)} required style={{width:'100%'}} />
          </label>
          <br/>
          <label>Location<br/>
            <input value={location} onChange={(e)=>setLocation(e.target.value)} required style={{width:'100%'}} />
          </label>
          <br/>
          <button style={{marginTop:8}} type="submit">Start Analysis</button>
        </form>
      </div>

      <div style={{border:'1px solid #e5e7eb', padding:12, borderRadius:8, minHeight:300}}>
        <h3>AI & Expert Chat</h3>
        <div style={{maxHeight:400, overflow:'auto', padding:8, background:'#fafafa', borderRadius:6}}>
          {messages.length === 0 && <p style={{color:'#6b7280'}}>No conversation yet.</p>}
          {messages.map((m,i)=> (
            <div key={i} style={{marginBottom:8}}>
              <div style={{fontSize:12,color:'#6b7280'}}>{m.role === 'ai' ? 'Soil Expert' : 'You'}</div>
              <div style={{background:m.role === 'ai' ? '#fff' : '#dcfce7', padding:8, borderRadius:6}}>{m.text}</div>
            </div>
          ))}
        </div>

        {nextQuestion && (
          <form onSubmit={sendAnswer} style={{marginTop:8}}>
            <div style={{marginTop:8}}><strong>Question:</strong> {nextQuestion}</div>
            <input value={answerText} onChange={(e)=>setAnswerText(e.target.value)} placeholder="Your answer" required style={{width:'100%', marginTop:6}} />
            <button style={{marginTop:6}} type="submit">Send Answer</button>
          </form>
        )}

      </div>
    </div>
  )
}
