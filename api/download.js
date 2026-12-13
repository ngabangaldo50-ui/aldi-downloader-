export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  const url = req.query.url || '';
  if(!url) return res.status(200).json({ error: 'url kosong' });

  let m = url.match(/instagram\.com\/(reel|p|reels)\/([A-Za-z0-9_-]+)/);
  if(!m) return res.status(200).json({ error: 'link IG salah' });
  let id = m[2];

  try {
    let r = await fetch('https://www.instagram.com/reel/' + id + '/embed/captioned/', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15',
        'Accept': 'text/html'
      }
    });
    let html = await r.text();
    let videoMatch = html.match(/"video_url":"([^"]+)"/) || html.match(/(https:\/\/[^"]+\.mp4[^"]*)/);
    let thumbMatch = html.match(/"thumbnail_url":"([^"]+)"/);
    if(!videoMatch) return res.status(200).json({ error: 'video ndak ketemu, coba link lain' });

    let videoUrl = videoMatch[1].replace(/\\u0026/g, '&').replace(/\\/g, '');
    return res.status(200).json({ status: 'ok', video: videoUrl, thumbnail: thumbMatch ? thumbMatch[1].replace(/\\/g, '') : '' });
  } catch(e) {
    return res.status(200).json({ error: 'server error: ' + e.message });
  }
}