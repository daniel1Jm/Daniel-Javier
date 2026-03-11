"use client";

import { useEffect, useState } from "react";
import dbConnect from "@/lib/mongodb/mongoose";
import styles from "./admin.module.css";
import Link from "next/link";
import AddMovieForm from "./AddMovieForm";

export default function AdminPage() {
  const [movies, setMovies] = useState<any[]>([]);
  const [stats, setStats] = useState({ total: 0, dead: 0 });
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/movies");
      const data = await res.json();
      setMovies(data);
      setStats({ total: data.length, dead: 0 }); // Simplified for now
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Admin Dashboard</h1>
        <div className={styles.stats}>
          <div className={styles.statCard}>
            <h3>Total Content</h3>
            <p>{stats.total}</p>
          </div>
          <div className={styles.statCard}>
            <h3>Dead Links</h3>
            <p className={stats.dead > 0 ? styles.alert : ""}>{stats.dead}</p>
          </div>
        </div>
      </header>

      {isAdding && (
        <AddMovieForm 
          onCancel={() => setIsAdding(false)} 
          onSuccess={() => { setIsAdding(false); fetchData(); }} 
        />
      )}

      <main className={styles.main}>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2>Content Management</h2>
            <button className={styles.addBtn} onClick={() => setIsAdding(true)}>+ Add Movie</button>
          </div>
          
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Streams</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {movies.map(movie => (
                <tr key={movie._id.toString()}>
                  <td>{movie.title}</td>
                  <td>{movie.category}</td>
                  <td>{/* count servers */} 2</td>
                  <td><span className={styles.badge}>Live</span></td>
                  <td>
                    <button className={styles.editBtn}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
