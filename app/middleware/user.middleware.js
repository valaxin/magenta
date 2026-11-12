import User from '../models/user.model.js'


export async function validateHeaders(req, res, next) {
  if (req.get('Content-Type') !== 'application/json') {
    res.status(415).json({ error: 'unsupported media type' })
  }
  next()
}

export async function sanitizeStringInput(value) {
  if (typeof value !== 'string') {
    return false
  }
  return value
    .trim()
    .slice(0, 100)
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export async function getAllUsers(req, res, next) {
  try {
    let users = await User.find()
    req.users = users
    next()
  } catch (err) {
    next(err)
  }
}

export async function keywordSearch(req, res, next) {
  try {
    let query = req.query.q
    let results = await User.find({
      $or: [{ name: { $regex: query, $options: 'i' } }, { role: { $regex: query, $options: 'i' } }],
    })
    req.searchResults = results
    next()
  } catch (err) {
    next(err)
  }
}