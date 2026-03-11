import dbConnect from '@/lib/mongodb/mongoose';
import Movie from '@/models/Movie';
import styles from './page.module.css';
import Navbar from '@/components/UI/Navbar';
import Hero from '@/components/UI/Hero';
import MovieCard from '@/components/UI/MovieCard';

export const dynamic = 'force-dynamic';

export default async function Home() {
  let movies = [];
  try {
    await dbConnect();
    movies = await Movie.find({}).sort({ createdAt: -1 });
  } catch (error) {
    console.error("DB Error on home:", error);
  }

  const featuredMovie = movies.find(m => m.isFeatured) || movies[0] || {
    title: "No Content Yet",
    description: "Please add movies via the Admin Dashboard.",
    backdrop: "https://images.alphacoders.com/124/1248067.jpg"
  };
  return (
    <div className={styles.container}>
      <Navbar />
      
      <main className={styles.main}>
        <Hero movie={featuredMovie} />
        
        <div className={styles.content}>
          <section className={styles.row}>
            <h2 className={styles.rowTitle}>Trending Now</h2>
            <div className={styles.movieGrid}>
              {movies.map((movie: any) => (
                <MovieCard key={movie._id.toString()} movie={movie} />
              ))}
            </div>
          </section>

          <section className={styles.row}>
            <h2 className={styles.rowTitle}>New Releases</h2>
            <div className={styles.movieGrid}>
              {[...movies].reverse().map((movie: any) => (
                <MovieCard key={movie._id.toString()} movie={movie} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
