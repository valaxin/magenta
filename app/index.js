import dotenv from 'dotenv'
import express from 'express'
import { connect } from 'mongoose'
import logger from 'morgan'

import { toNodeHandler, fromNodeHeaders } from 'better-auth/node'
import { auth } from './auth.js'

import * as self from './public/app.json' with { type: 'json' }

import trivia from './middleware/trivia.middleware.js'
import User from './models/user.model.js'
import { userSchema } from 'better-auth'

dotenv.config({ path: './../.env' })

const mongo = connect(process.env.MONGO_URL)

const app = express()

app.use(logger('dev'))
app.use(express.json())
app.use(express.static('public'))
app.set('trust proxy', true)
app.set('view engine', 'pug')

const getUser = async (req, res, next) => {
  try {
    res.locals.user = (await auth.api.getSession({ headers: fromNodeHeaders(req.headers) }))?.user
    
    next()
  } catch (err) {
    next()
  }
}

app.all('/api/auth/*splat', toNodeHandler(auth))

app.get('/', getUser, async (req, res) => {
  const data = { ...self.default, ...res.locals }
  console.log(data)
  res.render('index', data)
})

app.get('/quiz', getUser, trivia, async (req, res) => {
  const data = { ...self.default, ...res.locals }
  console.log(res.locals.score)
  res.render('index', data)
})

app.post('/quiz/success', async (req, res) => {
  try {
    let { id, score } = req.body
    const user = await User.findOne({ _id: id })
    user.$set('score', Number(score += user.score))
    user.save()
    res.json({ score: user.score })
  } catch (err) {
    res.status(500).json([err])
  }
})

app.post('/quiz/failure', async (req, res) => {
  try {
    let { id, score } = req.body
    const user = await User.findOne({ _id: id })
    user.$set('score', Number(score -= user.score))
    user.save()
    res.json({ score: user.score })
  } catch (err) {
    res.status(500).json([err])
  }
})

app.get('/questions', getUser, trivia, async (req, res) => {
  const data = { ...self.default, ...res.locals }
  res.json(data)
})

app.listen(3000, (err) => {
  if (err) console.log(err)
})
