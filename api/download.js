export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const url = req.query.url || '';
  if(!url) return res.status(200).json({ error: 'url kosong' });
  let m = url.match(/\/(reel|p|reels)\/([A-Za-z0-9_-]+)/);
  if(!m) return res.status(200).json({ error: 'link IG salah' });
  let id = m[2];
  let tries = [
    'https://www.ddinstagram.com/reel/' + id,
    'https://www.instagram.com/reel/' + id + '/embed/',
    'https://www.instagram.com/p/' + id + '/embed/'
  ];
  for(let u of tries){
    try{
      let r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36', 'Accept': 'text/html' } });
      let html = await r.text();
      let vm = html.match(/"video_url":"([^"]+)"/) || html.match(/property="og:video" content="([^"]+)"/) || html.match(/(https:\/\/[^"'\s]+\.mp4[^"'\s]*)/);
      let tm = html.match(/property="og:image" content="([^"]+)"/) || html.match(/"thumbnail_url":"([^"]+)"/);
      if(vm){
        let video = vm[1].replace(/\\u0026/g,'&').replace(/\\/g,'');
        let thumb = tm ? tm[1].replace(/\\/g,'') : '';
        return res.status(200).json({ status:'ok', video, thumbnail: thumb });
      }
    }catch(e){}
  }
  return res.status(200).json({ error: 'video ndak ketemu, coba link lain' });
}