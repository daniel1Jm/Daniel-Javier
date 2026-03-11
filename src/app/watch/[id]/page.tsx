"use client";

import React, { useEffect, useState } from "react";
import StreamingPlayer from "@/components/Player/StreamingPlayer";
import styles from "./page.module.css";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function WatchPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(`/api/movies`);
        const data = await res.json();
        const found = data.find((m: any) => m._id === id);
        setMovie(found);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  if (loading) return <div className={styles.container}><p>Loading...</p></div>;
  if (!movie) return <div className={styles.container}><p>Movie not found.</p></div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <Link href="/" className={styles.backBtn}>
          <ArrowLeft size={32} />
        </Link>
        <span className={styles.title}>Watching: {movie.title}</span>
      </div>

      <div className={styles.playerWrapper}>
        <StreamingPlayer 
          servers={movie.servers || []} 
          poster={movie.backdrop}
          onEnded={() => console.log("Video ended")}
        />
      </div>

      <div className={styles.info}>
        <h1>{movie.title}</h1>
        <p>{movie.description}</p>
      </div>
    </div>
  );
}
