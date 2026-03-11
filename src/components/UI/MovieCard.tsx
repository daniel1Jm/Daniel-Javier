"use client";

import React from "react";
import styles from "./MovieCard.module.css";
import { Play, Plus, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

import Link from "next/link";

interface MovieCardProps {
  movie: {
    _id: string;
    title: string;
    thumbnail: string;
    category: string;
  };
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link href={`/watch/${movie._id}`}>
      <motion.div 
        className={styles.card}
        whileHover={{ scale: 1.1, zIndex: 10 }}
        transition={{ duration: 0.3 }}
      >
        <img src={movie.thumbnail} alt={movie.title} className={styles.thumbnail} />
        
        <div className={styles.info}>
          <div className={styles.controls}>
            <div className={styles.left}>
              <div className={styles.iconBtn}><Play fill="white" size={16} /></div>
              <div className={styles.iconBtn}><Plus size={16} /></div>
            </div>
            <div className={styles.iconBtn}><ChevronDown size={16} /></div>
          </div>
          <h3 className={styles.title}>{movie.title}</h3>
          <p className={styles.meta}>{movie.category}</p>
        </div>
      </motion.div>
    </Link>
  );
}
