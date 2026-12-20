const form = document.getElementById('feedback')
const key = document.currentScript.dataset.form
const send = form.querySelector('button')
const statusLine = form.querySelector('[role=status]')
const requested = new URLSearchParams(location.search).get('topic')
const {topic, message, email, botcheck} = form.elements
const preset = {help:'Get help', privacy:'Privacy request', bug:'Report a bug', feature:'Suggest a feature'}[requested]
if (typeof preset === 'string') topic.value = preset
send.disabled = !key
if (!key) statusLine.textContent = 'The form is unavailable. Please use Discord on the Support page.'
message.addEventListener('input', () => message.setCustomValidity(''))

form.addEventListener('submit', async event => {
  event.preventDefault()
  if (send.disabled || botcheck.checked) return
  if (!message.value.trim()) {
    message.setCustomValidity('Please enter a message.')
    message.reportValidity()
    return
  }
  const payload = {
    access_key:key,
    from_name:'PixCanto by GOUTAM Lab',
    subject:'PixCanto beta feedback · ' + topic.value,
    topic:topic.value,
    email:email.value.trim(),
    message:message.value.trim(),
  }
  send.disabled = topic.disabled = message.disabled = email.disabled = true
  statusLine.textContent = 'Sending…'
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 20000)
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json'},
      body:JSON.stringify(payload), signal:controller.signal,
    })
    if (!response.ok || (await response.json()).success !== true) throw Error('Delivery unconfirmed')
    form.reset()
    statusLine.textContent = 'Message sent. Thank you for helping improve PixCanto.'
  } catch {
    statusLine.textContent = 'We couldn’t confirm delivery. Your message is still here. Try again or visit Support for Discord.'
  } finally {
    clearTimeout(timeout)
    send.disabled = topic.disabled = message.disabled = email.disabled = false
  }
})
