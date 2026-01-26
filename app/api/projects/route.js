import clientPromise from "@/lib/mongodb"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const client = await clientPromise
    const db = client.db("portfolio")
    const projects = await db.collection("projects").find().toArray()
    return NextResponse.json(projects)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 })
  }
}
