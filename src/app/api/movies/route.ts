import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb/mongoose";
import Movie from "@/models/Movie";
import Server from "@/models/Server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth/auth";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    // In production, check for admin role here
    
    await dbConnect();
    const data = await req.json();
    
    const { title, description, thumbnail, backdrop, category, type, servers } = data;
    
    const movie = await Movie.create({
      title,
      description,
      thumbnail,
      backdrop,
      category,
      type
    });
    
    if (servers && Array.isArray(servers)) {
      for (const s of servers) {
        await Server.create({
          movieId: movie._id,
          name: s.name,
          url: s.url,
          priority: s.priority || 1
        });
      }
    }
    
    return NextResponse.json(movie, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  await dbConnect();
  const movies = await Movie.find({}).sort({ createdAt: -1 });
  return NextResponse.json(movies);
}
