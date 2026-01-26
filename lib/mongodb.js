import { MongoClient } from "mongodb"

const uri = process.env.MONGODB_URI
const options = {}

if (!uri) throw new Error("Add MONGODB_URI to .env.local")

let client
let clientPromise

if (!global._mongoClientPromise) {
  client = new MongoClient(uri, options)
  global._mongoClientPromise = client.connect()
}
clientPromise = global._mongoClientPromise

export default clientPromise
