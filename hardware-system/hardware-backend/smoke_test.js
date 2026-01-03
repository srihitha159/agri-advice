const http = require('http');
function req(path, method='GET', data=null) {
  const opts = { hostname: 'localhost', port: 4000, path, method, headers: {} };
  if (data) {
    const s = JSON.stringify(data);
    opts.headers['Content-Type'] = 'application/json';
    opts.headers['Content-Length'] = Buffer.byteLength(s);
  }
  return new Promise((resolve, reject) => {
    const r = http.request(opts, (resp) => {
      let b = '';
      resp.on('data', c => b += c);
      resp.on('end', () => {
        try { resolve({ status: resp.statusCode, body: b ? JSON.parse(b) : null }); }
        catch (e) { resolve({ status: resp.statusCode, body: b }); }
      });
    });
    r.on('error', reject);
    if (data) r.write(JSON.stringify(data));
    r.end();
  });
}
(async () => {
  console.log('GET /api/latest');
  console.log(await req('/api/latest'));
  console.log('POST /api/sensor {moisture:450}');
  console.log(await req('/api/sensor', 'POST', { moisture: 450 }));
  console.log('GET /api/latest');
  console.log(await req('/api/latest'));
  console.log('POST /api/analyze');
  const analyze = await req('/api/analyze', 'POST', { crop: 'Maize', soilType: 'Loam', location: 'Field A' });
  console.log(analyze);
  const id = analyze.body && analyze.body.conversationId;
  if (!id) return console.error('No conversation id returned');
  console.log('POST /api/answer #1');
  console.log(await req('/api/answer', 'POST', { conversationId: id, answer: '3' }));
  console.log('POST /api/answer #2');
  console.log(await req('/api/answer', 'POST', { conversationId: id, answer: 'drip' }));
  console.log('GET /api/conversation/:id');
  console.log(await req(`/api/conversation/${id}`));
})();