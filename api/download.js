export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  const url = req.query.url || '';
  if (!url) return res.status(200).json({ error: 'url kosong' });
  try {
    const r = await fetch('https://developers.getinsaver.com/v1/resolve', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer gis_live_pMv1kdLIcI-urq8glYIfL99OEChnc9qc',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ service: 'instagram', url: url })
    });
    const data = await r.json();
    return res.status(200).json(data);
  } catch (e) {
    return res.status(200).json({ error: 'Gagal: ' + e.message });
  }
}