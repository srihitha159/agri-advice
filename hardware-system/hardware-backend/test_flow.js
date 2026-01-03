const axios = require('axios');

async function run(){
  try{
    await axios.post('http://localhost:4000/api/sensor', { moisture: 250 })
    console.log('Posted moisture 250')

    const latest = await axios.get('http://localhost:4000/api/latest')
    console.log('Latest:', latest.data)

    const analyze = await axios.post('http://localhost:4000/api/analyze', { crop:'Tomato', soilType:'Loamy', location:'Field A' })
    console.log('Analyze start:', analyze.data)

    const convId = analyze.data.conversationId
    let res = await axios.post('http://localhost:4000/api/answer', { conversationId: convId, answer: '3' })
    console.log('After answer 1:', res.data)

    res = await axios.post('http://localhost:4000/api/answer', { conversationId: convId, answer: 'Drip' })
    console.log('Final result:', res.data.final)
  }catch(err){
    console.error(err.message)
  }
}

run()
