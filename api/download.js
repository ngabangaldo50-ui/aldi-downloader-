export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const raw = req.query.url || '';
  if (!raw) return res.status(200).json({ error: 'url kosong' });
  const m = raw.match(/https?:\/\/[^\s]+/);
  const url = m ? m[0] : raw;

  // === 1. TIKTOK GRATIS pake TikWM (unlimited) ===
  if (url.includes('tiktok.com')) {
    try {
      const r = await fetch('https://www.tikwm.com/api/?url=' + encodeURIComponent(url));
      const j = await r.json();
      if (j?.data?.play) {
        return res.status(200).json({ items: [{ url: j.data.play, thumbnail: j.data.cover }] });
      }
    } catch(e) {}
  }

  // === 2. IG GRATIS coba server gratis ===
  if (url.includes('instagram.com')) {
    try {
      const r = await fetch('https://api.vreden.my.id/api/igdownload?url=' + encodeURIComponent(url));
      const j = await r.json();
      const v = j?.result?.[0]?.url || j?.result?.url || j?.data?.[0]?.url;
      if (v) return res.status(200).json({ items: [{ url: v, thumbnail: j?.result?.[0]?.thumbnail || '' }] });
    } catch(e) {}
  }

  // === 3. KALAU GRATIS GAGAL, BARU PAKE GetInSaver (kepotong 1 credit) ===
  let service = 'instagram';
  if (url.includes('tiktok.com')) service = 'tiktok';
  else if (url.includes('facebook.com') || url.includes('fb.watch')) service = 'facebook';
  try {
    const r = await fetch('https://developers.getinsaver.com/v1/resolve', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer gis_live_pMv1kdLIcI-urq8glYIfL99OEChnc9qc',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ service, url })
    });
    const data = await r.json();
    return res.status(200).json(data);
  } catch (e) {
    return res.status(200).json({ error: 'Gagal: ' + e.message });
  }
}