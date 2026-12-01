import mongoose, { Schema } from 'mongoose'

const UserSchema = new Schema({
  name: String,
  email: String,
  emailVerified: Boolean,
  image: String,
  score: Number,
  createdAt: Date,
  updatedAt: Date,
})

const User = mongoose.models.User || mongoose.model('User', UserSchema, 'user')

export default User