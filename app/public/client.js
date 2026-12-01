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

const answer = document.querySelectorAll('.answer-button')
answer.forEach((button) => {
  // when you click an answer
  button.addEventListener('click', async (e) => {
    // remove any pre-existing classes
    e.target.parentNode.classList.remove('correct')
    e.target.parentNode.classList.remove('incorrect')

    let curId = document.body.querySelector('.user-name[data-id]').dataset?.id

    // grab the question / answer
    let questionContainer = e.target.parentNode.querySelector('h3')
    let correctAnswer = questionContainer.dataset.solve
    let usersScore = Number(document.querySelector('span.score').innerText)

    // if the selected button's value matches the known answer
    if (correctAnswer == e.target.value) {
      e.target.parentNode.classList.add('correct')
      const increase = await post('/quiz/success', { id: curId, score: usersScore += 1 })
    } else {
      e.target.parentNode.classList.toggle('incorrect')
      const decrease = await post('/quiz/failure', { id: curId, score: usersScore -= 1 })
    }

    // console.log({relQuestion, ParentNode: e.target.parentNode, solve, selectedValue: e.target.value})
  })
})
