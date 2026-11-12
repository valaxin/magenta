import dotenv from 'dotenv'
import express from 'express'
import { connect } from 'mongoose'
import logger from 'morgan'

import { toNodeHandler, fromNodeHeaders } from 'better-auth/node'
import { auth } from './auth.js'

import users from './routes/user.route.js'
import { getAllUsers } from './middleware/user.middleware.js'
import * as locals from './public/app.json' with { type: 'json' }

dotenv.config({ path: './../.env' })

const mongo = connect(process.env.MONGO_URL)
const app = express()

app.use(logger('dev'))
app.use(express.json())
app.use(express.static('public'))
app.set('trust proxy', true)
app.set('view engine', 'pug')

const getUser = async (req) => (
  await auth.api.getSession(
    { headers: fromNodeHeaders(req.headers) }
  ))?.user;


app.all("/api/auth/*splat", toNodeHandler(auth));

app.get('/', async (req, res) => {
  const user = await getUser(req);
  res.render('index', { locals, user })
})


// app.use('/api/v1/users', users)

app.listen(3000, (err) => {
  if (err) console.log(err)
})
