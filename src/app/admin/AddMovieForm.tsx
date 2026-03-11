"use client";

import { useState } from "react";
import styles from "./admin.module.css";

export default function AddMovieForm({ onCancel, onSuccess }: { onCancel: () => void, onSuccess: () => void }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    thumbnail: "",
    backdrop: "",
    category: "Movies",
    type: "movie",
    servers: [{ name: "Server 1", url: "", priority: 1 }]
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/movies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (res.ok) onSuccess();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addServer = () => {
    setFormData({
      ...formData,
      servers: [...formData.servers, { name: `Server ${formData.servers.length + 1}`, url: "", priority: 1 }]
    });
  };

  return (
    <div className={styles.modal}>
      <div className={styles.modalContent}>
        <h2>Add New Content</h2>
        <form onSubmit={handleSubmit}>
          <input 
            placeholder="Title" 
            value={formData.title} 
            onChange={e => setFormData({...formData, title: e.target.value})} 
            required 
          />
          <textarea 
            placeholder="Description" 
            value={formData.description} 
            onChange={e => setFormData({...formData, description: e.target.value})} 
          />
          <input 
            placeholder="Thumbnail URL" 
            value={formData.thumbnail} 
            onChange={e => setFormData({...formData, thumbnail: e.target.value})} 
          />
          <input 
            placeholder="Backdrop URL" 
            value={formData.backdrop} 
            onChange={e => setFormData({...formData, backdrop: e.target.value})} 
          />
          
          <div className={styles.serversSection}>
            <h3>Streaming Servers (.m3u8)</h3>
            {formData.servers.map((s, i) => (
              <div key={i} className={styles.serverInput}>
                <input 
                  placeholder="URL" 
                  value={s.url} 
                  onChange={e => {
                    const newServers = [...formData.servers];
                    newServers[i].url = e.target.value;
                    setFormData({...formData, servers: newServers});
                  }} 
                  required
                />
              </div>
            ))}
            <button type="button" onClick={addServer} className={styles.secondaryBtn}>+ Add Another Source</button>
          </div>

          <div className={styles.formActions}>
            <button type="button" onClick={onCancel} className={styles.cancelBtn}>Cancel</button>
            <button type="submit" disabled={loading} className={styles.submitBtn}>
              {loading ? "Saving..." : "Save Movie"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
