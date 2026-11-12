import express from 'express'
import { getAllUsers, sanitizeStringInput, validateHeaders, keywordSearch } from '../middleware/user.middleware.js'
import User from '../models/user.model.js'

const router = express.Router()

// .../api/v1/users all the endpoints within this route,

router.get('/', async (req, res) => {
  let prefix = `/api/v1/users`
  res.json({
    version: 1,
    endpoints: [
      { method: 'GET', location: `${prefix}/all`, info: 'all the users' },
      { method: 'PUT', location: `${prefix}/:id`, info: 'update a single user by id' },
      { method: 'GET', location: `${prefix}/:id`, info: 'return a single user by id' },
      { method: 'DELETE', location: `${prefix}/:id`, info: 'remove a single user by id' },
      { method: 'POST', location: `${prefix}/new`, info: 'create a new user, returns id' },
      { method: 'GET', location: `${prefix}/search/`, info: 'search for user' },
      {
        method: 'GET',
        location: `${prefix}/search/:name`,
        info: 'search for user by role name',
        note: 'not implimented',
      },
    ],
  })
})

router.get('/all', getAllUsers, async (req, res) => {
  try {
    res.json(req.users)
  } catch (err) {
    send(500).json(err)
  }
})

router.get('/search', validateHeaders, keywordSearch, async (req, res) => {
  try {
    res.json(req.searchResults)
  } catch (err) {
    res.json(err)
  }
})

router.post('/new', validateHeaders, async (req, res) => {
  try {
    let { name, email, role } = req.body
    let user = new User({ name, email, role })
    await user.save()
    res.json({ id: user.id })
  } catch (err) {
    res.json(err)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    let user = await User.findById(req.params.id)
    if (!user) {
      res.status(404).json({ err: 'not found' })
    }
    res.json(user)
  } catch (err) {
    res.status(500).json(err)
  }
})

router.put('/:id', async (req, res, next) => {
  try {
    let user = await User.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true })
    res.json(user)
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: err })
  }
})

router.delete('/:id', async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id)
    res.send(410)
  } catch (err) {
    res.send(err)
  }
})

export default router
