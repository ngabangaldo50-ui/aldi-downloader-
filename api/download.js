export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');
  const url = req.query.url || '';
  if(!url) return res.status(200).json({ error: 'url kosong' });
  try {
    let r = await fetch('https://api.cobalt.tools/api/json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ url: url, vQuality: '720' })
    });
    let j = await r.json();
    if(j.url) return res.status(200).json({ status: 'ok', video: j.url, thumbnail: j.thumb || '' });
    if(j.picker) return res.status(200).json({ status: 'ok', video: j.picker[0].url, thumbnail: j.thumb || '' });
    return res.status(200).json({ error: 'cobalt gagal: ' + (j.text || 'coba lagi') });
  } catch(e) {
    return res.status(200).json({ error: 'server error: ' + e.message });
  }
}