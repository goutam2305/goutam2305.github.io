// All public pages use the same shell, including the guide at its original address.
import { readFileSync, writeFileSync } from 'node:fs'
import { site } from '../src/site.js'

const root = '/pixcanto/'
const routes = {
  index:'index.html', guide:'draw/guide.html', support:'support.html',
  feedback:'feedback.html', privacy:'privacy.html', credits:'credits.html'
}
const titles = {
  index:'PixCanto · Free pixel art and sprite animation editor',
  guide:'Animate Pip · PixCanto guide', support:'Support PixCanto',
  feedback:'Feedback · PixCanto', privacy:'Privacy notice · PixCanto', credits:'Credits · PixCanto'
}
const descriptions = {
  index:'Draw pixel art, animate sprites and export transparent PNG sprite sheets in your browser.',
  guide:'Try six lessons with Pip. Edit an animation, adjust the scarf and export a sprite sheet.',
  support:'Support development, ask a question and get help with projects and exports.',
  feedback:'Contact GOUTAM Lab for help with PixCanto, report a bug or suggest a feature.',
  privacy:'How PixCanto handles projects, local storage, feedback and external services.',
  credits:'PixCanto software credits, open-source notices and typeface licenses.'
}
for (const [page, path] of Object.entries(routes)) {
  const links = names => names.map(name => {
    const key = name.toLowerCase()
    const url = root + (['tools','roadmap'].includes(key) ? '#'+key : routes[key])
    return '<a href="'+url+'"'+(page===key ? ' aria-current="page"' : '')+'>'+name+'</a>'
  }).join(' ')
  const article = readFileSync('src/pixcanto/'+page+'.html','utf8')
    .replaceAll('{{kofi}}',site.kofiUrl).replaceAll('{{discord}}',site.discordUrl)
  const scripts = []
  if(page==='guide' || page==='index') scripts.push('<script defer src="/pixcanto/walk.js"></script>')
  if(page==='feedback') scripts.push('<script defer src="/pixcanto/feedback.js" data-form="'+site.web3formsKey+'"></script>')
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titles[page]}</title>
<meta name="description" content="${descriptions[page]}">
<meta property="og:image" content="https://goutam2305.github.io/pixcanto/preview.png">
<link rel="icon" href="/pixcanto/tiger.png">
<link rel="preload" href="/pixcanto/outfit.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/pixcanto/style.css">
<link rel="stylesheet" href="/pixcanto/shared.css">
${scripts.join('')}
</head>
<body>
<header>
<a class="brand" href="/pixcanto/"><img src="/pixcanto/tiger.png" width="72" height="65" alt="">PixCanto</a>
<nav aria-label="Main">${links(['Tools','Roadmap','Guide','Support','Feedback'])}</nav>
<a class="btn" href="/pixcanto/draw/">Open editor ↗</a>
</header>
${article.trim()}
<footer>
<a class="lab" href="/">PixCanto <small>by GOUTAM Lab</small></a>
<nav aria-label="More">${links(['Guide','Support','Feedback','Privacy','Credits'])}</nav>
</footer>
</body>
</html>
`
  writeFileSync('public/pixcanto/'+path,html)
}
