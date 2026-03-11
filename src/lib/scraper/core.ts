import dbConnect from "../mongodb/mongoose";
import Movie from "@/models/Movie";
import Server from "@/models/Server";

export async function validateStream(url: string) {
  try {
    const response = await fetch(url, { method: "HEAD", timeout: 5000 } as any);
    return response.ok;
  } catch (error) {
    return false;
  }
}

export async function runScraper() {
  await dbConnect();
  
  // This is a generic framework. 
  // In a real scenario, you would use axios/cheerio or puppeteer here.
  console.log("Running scraper engine...");
  
  const movies = await Movie.find({});
  
  for (const movie of movies) {
    console.log(`Checking streams for: ${movie.title}`);
    
    // Logic to find new links would go here
    // For now, let's validate existing ones
    const servers = await Server.find({ movieId: movie._id });
    
    for (const server of servers) {
      const isValid = await validateStream(server.url);
      if (!isValid) {
        console.warn(`Stream down for ${movie.title}: ${server.name}`);
        server.status = "offline";
      } else {
        server.status = "online";
      }
      server.lastChecked = new Date();
      await server.save();
    }
  }
}
