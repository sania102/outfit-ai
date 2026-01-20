'use client';

import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import axios from 'axios';


export default function WardrobePage() {
  const router = useRouter();
  const { user, isLoaded } = useUser();

  const [wardrobe, setWardrobe] = useState<any[]>([]);
  const [filter, setFilter] = useState('all');
  const [dragover, setDragover] = useState(false);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: '',
    category: 'tops',
    imageBase64: '',
  });

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (isLoaded && !user) {
      router.push('/sign-in');
      return;
    }

    if (user?.id) {
      fetchWardrobe();
    }
  }, [isLoaded, user]);

  const fetchWardrobe = async () => {
    try {
      const res = await axios.get('/api/wardrobe/get', {
        params: { clerkId: user?.id },
      });
      setWardrobe(res.data.items || []);
    } catch (error) {
      console.error('Failed to fetch wardrobe:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileSelect = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setFormData((prev) => ({ ...prev, imageBase64: base64 }));
      setPreviewUrl(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      handleFileSelect(file);
      setFormData((prev) => ({
        ...prev,
        name: file.name.split('.')[0],
      }));
    }
  };

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragover(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      handleFileSelect(file);
      setFormData((prev) => ({
        ...prev,
        name: file.name.split('.')[0],
      }));
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragover(true);
  };

  const handleDragLeave = () => {
    setDragover(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.imageBase64) {
      alert('Please fill in all fields');
      return;
    }

    try {
      await axios.post('/api/wardrobe/add', {
        clerkId: user?.id,
        name: formData.name,
        category: formData.category,
        imageUrl: formData.imageBase64,
        cloudinaryId: 'local',
      });

      setFormData({
        name: '',
        category: 'tops',
        imageBase64: '',
      });
      setPreviewUrl(null);

      fetchWardrobe();
    } catch (error) {
      console.error('Error creating item:', error);
      alert('Failed to add item. Please try again.');
    }
  };

  const deleteItem = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      await axios.delete('/api/wardrobe/delete', {
        data: {
          clerkId: user?.id,
          itemId: id,
        },
      });
      setWardrobe(wardrobe.filter((item) => item._id !== id));
    } catch (error) {
      console.error('Error deleting item:', error);
      alert('Failed to delete item.');
    }
  };

  const filteredWardrobe =
    filter === 'all'
      ? wardrobe
      : wardrobe.filter((item) => item.category.toLowerCase() === filter);

  if (!isLoaded || loading || !user) {
    return <div style={{ padding: '1.6rem' }}>Loading...</div>;
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>


      {/* Header */}
      <div style={{ background: 'white', padding: '1.6rem', borderBottom: '1px solid #e5e7eb' }}>
        <h1 style={{ fontSize: '1.7rem', color: '#333', marginBottom: '0.3rem' }}>My Wardrobe</h1>
        <p style={{ color: '#666', fontSize: '0.95rem' }}>
          Manage your virtual closet and upload new items
        </p>
      </div>

      {/* Main Content */}
      <div style={{ padding: '1.6rem', maxWidth: '1100px', margin: '0 auto' }}>
        {/* Upload Section */}
        <div
          style={{
            background: 'white',
            padding: '1.6rem',
            borderRadius: '14px',
            boxShadow: '0 4px 18px rgba(0,0,0,0.1)',
            marginBottom: '1.6rem',
          }}
        >
          <h2 style={{ fontSize: '1.3rem', marginBottom: '1.2rem', color: '#333' }}>
            Add New Item to Wardrobe
          </h2>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div
  onClick={() => document.getElementById('fileInput')?.click()}
            ></div>
            <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontWeight: 600, color: '#333', fontSize: '0.9rem' }}>
                  Item Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., Blue Denim Shirt"
                  style={{
                    width: '100%',
                    padding: '0.65rem',
                    border: '2px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                  }}
                />
              </div>

              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.35rem', fontWeight: 600, color: '#333', fontSize: '0.9rem' }}>
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    padding: '0.65rem',
                    border: '2px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    background: 'white',
                  }}
                >
                  <option value="tops">Tops</option>
                  <option value="bottoms">Bottoms</option>
                  <option value="dresses">Dresses</option>
                  <option value="outerwear">Outerwear</option>
                  <option value="shoes">Shoes</option>
                  <option value="accessories">Accessories</option>
                </select>
              </div>

              <button
                type="submit"
                style={{
                  background: '#6366f1',
                  color: 'white',
                  padding: '0.65rem 1.2rem',
                  borderRadius: '8px',
                  fontWeight: 600,
                  border: 'none',
                  minWidth: '110px',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                }}
              >
                Add Item
              </button>
            </div>

            <div
              onClick={() => document.getElementById('fileInput')?.click()}
              onDrop={handleFileDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              style={{
                border: '2px dashed #d1d5db',
                borderRadius: '8px',
                padding: '1.2rem',
                textAlign: 'center',
                cursor: 'pointer',
                background: dragover ? '#f0f4ff' : '#fff',
                transition: 'all 0.2s',
              }}
            >
              {previewUrl ? (
                <div>
                  <img
                    src={previewUrl}
                    alt="Preview"
                    style={{
                      maxWidth: '180px',
                      maxHeight: '130px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      marginBottom: '0.4rem',
                    }}
                  />
                  <div style={{ fontWeight: 600, color: '#333', fontSize: '0.9rem' }}>Click to change photo</div>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: '1.6rem', marginBottom: '0.4rem' }}>📸</div>
                  <div style={{ fontWeight: 600, color: '#333', marginBottom: '0.2rem', fontSize: '0.9rem' }}>
                    Upload Your Cloth Photo
                  </div>
                  <div style={{ color: '#666', fontSize: '0.8rem' }}>
                    Drag and drop image here, or click to browse
                  </div>
                </div>
              )}

              <input
                id="fileInput"
                type="file"
                accept="image/*"
                onChange={handleFileInput}
                style={{ display: 'none' }}
              />
            </div>
          </form>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '0.8rem', marginBottom: '1.6rem', flexWrap: 'wrap' }}>
          {['all', 'tops', 'bottoms', 'dresses', 'outerwear', 'shoes', 'accessories'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                background: filter === cat ? '#6366f1' : 'white',
                color: filter === cat ? 'white' : '#666',
                border: `2px solid ${filter === cat ? '#6366f1' : '#e5e7eb'}`,
                padding: '0.4rem 0.9rem',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredWardrobe.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1.6rem', color: '#666' }}>
            <div style={{ fontSize: '3.2rem', marginBottom: '0.8rem' }}>👗</div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '0.4rem', color: '#333' }}>
              Welcome! Let's build your wardrobe
            </h3>
            <p style={{ marginBottom: '1.6rem', fontSize: '0.9rem' }}>
              Start by uploading photos of your clothes. Add at least 2-3 items to get personalized outfit
              recommendations!
            </p>
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              gap: '1.2rem',
            }}
          >
            {filteredWardrobe.map((item) => (
              <div
                key={item._id}
                style={{
                  background: 'white',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 18px rgba(0,0,0,0.1)',
                  transition: 'transform 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-4px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <div
                  style={{
                    width: '100%',
                    height: '170px',
                    background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2.4rem',
                    color: '#9ca3af',
                  }}
                >
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    '👕'
                  )}
                </div>

                <div style={{ padding: '0.8rem' }}>
                  <div style={{ fontWeight: 600, color: '#333', marginBottom: '0.3rem', fontSize: '0.9rem' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.4rem' }}>
                    {item.category}
                  </div>
                  <button
                    onClick={() => deleteItem(item._id)}
                    style={{
                      background: '#ef4444',
                      color: 'white',
                      padding: '0.25rem 0.7rem',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
