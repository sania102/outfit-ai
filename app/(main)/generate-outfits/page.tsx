'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '@clerk/nextjs';
import OutfitCollage from '@/components/OutfitCollage';

const examplePrompts = [
  'Office meeting tomorrow at 2 PM',
  'Date night at a fancy restaurant',
  'Weekend brunch with friends',
  'Gym workout session',
  'Casual coffee meetup',
  'Formal business presentation',
];

export default function GenerateOutfitsPage() {
  const { user, isLoaded } = useUser();

  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiOutfit, setAiOutfit] = useState<any>(null);

  // ✅ Saved outfits from MongoDB
  const [savedOutfits, setSavedOutfits] = useState<any[]>([]);

  /* ============================
     LOAD SAVED OUTFITS (DB)
  ============================ */
  useEffect(() => {
    if (!isLoaded || !user?.id) return;

    const fetchSavedOutfits = async () => {
      try {
        const res = await fetch(
          `/api/outfits/get?clerkId=${user.id}`
        );
        const data = await res.json();

        if (res.ok && Array.isArray(data.outfits)) {
          setSavedOutfits(data.outfits);
        }
      } catch (err) {
        console.error('❌ Failed to load saved outfits');
      }
    };

    fetchSavedOutfits();
  }, [isLoaded, user?.id]);

  /* ============================
     GENERATE OUTFIT
  ============================ */
  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    if (!isLoaded || !user?.id) {
      alert('User not loaded yet. Please wait.');
      return;
    }

    try {
      setLoading(true);

      const res = await fetch('/api/outfits/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clerkId: user.id,
          prompt,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Something went wrong');
        return;
      }

      setAiOutfit(data.result);
    } catch {
      alert('Something went wrong while generating outfit');
    } finally {
      setLoading(false);
    }
  };

  /* ============================
     SAVE OUTFIT (DB)
  ============================ */
  const handleSaveOutfit = async (outfit: any) => {
    if (!user?.id) return;

    try {
      const res = await fetch('/api/outfits/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clerkId: user.id,
          prompt,
          outfit,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Save failed');
        return;
      }

      // ✅ Add newly saved outfit on top
     setSavedOutfits((prev) => [
  {
    _id: data.saved._id,
    outfit, // ← THIS is what OutfitCollage needs
  },
  ...prev,
]);
 
    } catch {
      alert('Failed to save outfit');
    }
  };

  /* ============================
     DELETE OUTFIT (DB)
  ============================ */
  const handleDeleteOutfit = async (id: string) => {
    try {
      await fetch(`/api/outfits/delete?id=${id}`, {
        method: 'DELETE',
      });

      setSavedOutfits((prev) =>
        prev.filter((o) => o._id !== id)
      );
    } catch {
      alert('Failed to delete outfit');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      {/* Header */}
      <div
        style={{
          background: 'white',
          padding: '2rem',
          borderBottom: '1px solid #e5e7eb',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1
            style={{
              fontSize: '2rem',
              color: '#333',
              marginBottom: '0.5rem',
            }}
          >
            AI Outfit Recommendations
          </h1>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>
            Describe your event and get personalized outfit suggestions
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div
        style={{
          padding: '2rem',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {/* Prompt Section */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            background: 'white',
            padding: '2rem',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
            marginBottom: '2rem',
          }}
        >
          <h2
            style={{
              fontSize: '1.5rem',
              marginBottom: '1rem',
              color: '#333',
            }}
          >
            What's the occasion?
          </h2>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Tell us about your event, the weather, your mood, or any specific requirements..."
            style={{
              width: '100%',
              padding: '1rem',
              border: '2px solid #e5e7eb',
              borderRadius: '12px',
              fontSize: '1rem',
              resize: 'vertical',
              minHeight: '120px',
              fontFamily: 'inherit',
            }}
          />

          {/* Example Prompts */}
          <div style={{ marginTop: '1rem' }}>
            <div
              style={{
                fontWeight: '600',
                color: '#333',
                marginBottom: '0.5rem',
              }}
            >
              Try these examples:
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}
            >
              {examplePrompts.map((item, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setPrompt(item)}
                  style={{
                    background: '#f3f4f6',
                    color: '#666',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  {item}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            disabled={!prompt.trim() || loading}
            onClick={handleGenerate}
            style={{
              background: prompt.trim() ? '#6366f1' : '#9ca3af',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '12px',
              fontSize: '1.1rem',
              fontWeight: '600',
              marginTop: '1rem',
              border: 'none',
              cursor: prompt.trim() ? 'pointer' : 'not-allowed',
            }}
          >
            {loading ? 'Generating...' : 'Get Outfit Ideas'}
          </motion.button>
        </motion.div>

        {/* GENERATED OUTFIT */}
        <OutfitCollage outfit={aiOutfit} onSave={handleSaveOutfit} />

        {/* SAVED OUTFITS — BELOW ONLY */}
        {savedOutfits.length > 0 && (
          <div style={{ marginTop: '32px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: 700 }}>
              Saved Outfits ❤️
            </h2>

            {savedOutfits.map((item) => (
              <OutfitCollage
                key={item._id}
                outfit={item.outfit}
                onDelete={() => handleDeleteOutfit(item._id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
