"use client";

import React from "react";
import styles from "./Hero.module.css";
import { Play, Info } from "lucide-react";

interface HeroProps {
  movie: {
    title: string;
    description: string;
    backdrop: string;
  };
}

export default function Hero({ movie }: HeroProps) {
  return (
    <div className={styles.hero}>
      <div className={styles.overlay} />
      <img src={movie.backdrop} alt={movie.title} className={styles.backdrop} />
      
      <div className={styles.content}>
        <h1 className={styles.title}>{movie.title}</h1>
        <p className={styles.description}>{movie.description}</p>
        
        <div className={styles.buttons}>
          <button className={styles.playBtn}>
            <Play fill="black" size={24} /> Play
          </button>
          <button className={styles.infoBtn}>
            <Info size={24} /> More Info
          </button>
        </div>
      </div>
    </div>
  );
}
