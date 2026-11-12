const post = (url, body) =>
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
document.getElementById('in')?.addEventListener('click', async () => {
  const r = await post('/api/auth/sign-in/social', { provider: 'github', callbackURL: '/' })
  location.href = (await r.json()).url
})
document.getElementById('out')?.addEventListener('click', async () => {
  await post('/api/auth/sign-out', {})
  location.reload()
})
