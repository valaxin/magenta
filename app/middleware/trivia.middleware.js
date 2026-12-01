/** @abstract -- express middleware, fetches a question from an api, saving it in the response object */

import { decode } from 'he'

export default async function (req, res, next) {
  try {
    // user doesn't exist
    if (!res.locals.user) {
      throw new Error('trivia middleare says no user')
    }

    // mutate quiz data into something we're gonna save
    const normalizeTriviaSource = (json) => {
      try {
        const data = []
        // since i had to add the answer to the array i wanted to also
        // then shuffle the array so it wouldn't always be the last button
        const shuffler = (arr) => {
          let idx = arr.length

          // While there remain elements to shuffle...
          while (idx != 0) {
            // Pick a remaining element...
            let ran = Math.floor(Math.random() * idx)
            idx--

            // And swap it with the current element.
            ;[arr[idx], arr[ran]] = [arr[ran], arr[idx]]
          }
          return arr
        }

        const decodeHtml = (html) => {
          var txt = document.createElement('textarea')
          txt.innerHTML = html
          return txt.value
        }

        // push each question to a data object
        for (const [idx, question] of Object.entries(json.results)) {
          // console.log(question)

          data.push({
            idx,
            answers: shuffler([...question.incorrect_answers, question.correct_answer]),
            ...question,
          })
        }

        return data
      } catch (err) {
        console.log(err)
      }
    }

    // query
    const parameters = {
      amount: 5,
      catagory: 9,
      difficulty: 'medium',
      type: 'multiple',
    }

    // format and send the query
    const triviaEndpoint = `${process.env.ODB_TRIVIA_API}?${new URLSearchParams(parameters).toString()}`
    const triviaAPI = await fetch(triviaEndpoint, { method: 'GET' })

    // good response
    if (triviaAPI.ok) {
      if (triviaAPI.headers.get('Content-Type') === `application/json`) {
        try {
          const questions = await triviaAPI.json()
          res.locals.questions = normalizeTriviaSource(questions)
          next()
        } catch (err) {
          throw new Error(`not good`)
        }
      } else {
        // bad data
        throw new Error(`${triviaAPI.headers.get('Content-Type')} <- NOT JSON`)
      }
    } else {
      // bad response
      throw new Error(`fetch returned ${triviaAPI.status} from ${triviaEndpoint}`, {})
    }
  } catch (err) {
    next(err)
  }
}
