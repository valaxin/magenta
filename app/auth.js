import dotenv from 'dotenv'
import { betterAuth } from 'better-auth'
import { mongodbAdapter } from '@better-auth/mongo-adapter'
import { MongoClient } from 'mongodb'

dotenv.config({ path: './../.env' })

const client = new MongoClient(process.env.MONGO_URL)

export const auth = betterAuth({
  database: mongodbAdapter(client.db()),
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    },
  },
})
