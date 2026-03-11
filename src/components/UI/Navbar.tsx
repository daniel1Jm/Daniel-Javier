"use client";

import React, { useState, useEffect } from "react";
import styles from "./Navbar.module.css";
import { Search, Bell, User, Menu } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.left}>
        <Link href="/" className={styles.logo}>NETFLIX</Link>
        <div className={styles.links}>
          <Link href="/">Home</Link>
          <Link href="/series">TV Shows</Link>
          <Link href="/movies">Movies</Link>
          <Link href="/new">New & Popular</Link>
          <Link href="/list">My List</Link>
        </div>
      </div>

      <div className={styles.right}>
        <div className={`${styles.searchBox} ${isSearchOpen ? styles.open : ""}`}>
          <Search 
            size={22} 
            className={styles.searchIcon} 
            onClick={() => setIsSearchOpen(!isSearchOpen)} 
          />
          {isSearchOpen && (
            <input 
              type="text" 
              placeholder="Titles, people, genres" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className={styles.searchInput}
            />
          )}
        </div>
        <div className={styles.iconBtn}><Bell size={22} /></div>
        <div className={styles.profile}>
          <User size={22} />
          <div className={styles.dropdown}>
            {/* Logic for profile dropdown */}
          </div>
        </div>
      </div>
    </nav>
  );
}
