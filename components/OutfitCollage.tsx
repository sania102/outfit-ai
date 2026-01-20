'use client';

interface OutfitCollageProps {
  outfit: any;
  onSave?: (outfit: any) => void;   // for generated outfit
  onDelete?: () => void;            // for saved outfits
}

export default function OutfitCollage({
  outfit,
  onSave,
  onDelete,
}: OutfitCollageProps) {
  if (!outfit) return null;

  // ✅ SAFE IMAGE RESOLVER
  const getImageSrc = (value: any) => {
    if (!value) return null;
    if (typeof value === 'object' && value.imageUrl) return value.imageUrl;
    if (typeof value === 'string' && value.startsWith('data:image')) return value;
    if (typeof value === 'string' && value.startsWith('http')) return value;
    return null;
  };

  const top = getImageSrc(outfit.top);
  const bottom = getImageSrc(outfit.bottom);
  const dress = getImageSrc(outfit.dress);
  const shoes = getImageSrc(outfit.shoes);
  const accessory = getImageSrc(outfit.accessory);

  const handleSave = () => {
    if (onSave) {
      onSave(outfit);
      alert('Outfit saved successfully ❤️');
    }
  };

  return (
    <div
      style={{
        marginTop: '24px',
        padding: '20px',
        borderRadius: '16px',
        background: '#ffffff',
        boxShadow: '0 10px 30px rgba(0,0,0,0.08)',

        /* 🔒 WIDTH FIX */
        maxWidth: '420px',
        marginLeft: 'auto',
        marginRight: 'auto',
      }}
    >
      <h2
        style={{
          fontSize: '20px',
          fontWeight: 700,
          marginBottom: '16px',
          textAlign: 'center',
        }}
      >
        Your AI Outfit ✨
      </h2>

      {/* 🧥 SINGLE COLLAGE CARD */}
      <div
        style={{
          background: '#f8fafc',
          borderRadius: '14px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          alignItems: 'center',
        }}
      >
        {/* TOP or DRESS */}
        {dress ? (
          <img
            src={dress}
            alt="Dress"
            style={{
              width: '100%',
              maxHeight: '240px',
              objectFit: 'contain',
            }}
          />
        ) : (
          top && (
            <img
              src={top}
              alt="Top"
              style={{
                width: '100%',
                maxHeight: '180px',
                objectFit: 'contain',
              }}
            />
          )
        )}

        {/* BOTTOM */}
        {bottom && !dress && (
          <img
            src={bottom}
            alt="Bottom"
            style={{
              width: '100%',
              maxHeight: '200px',
              objectFit: 'contain',
            }}
          />
        )}

        {/* ACCESSORIES + SHOES */}
        {(accessory || shoes) && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            {accessory && (
              <img
                src={accessory}
                alt="Accessory"
                style={{
                  width: '110px',
                  height: '110px',
                  objectFit: 'contain',
                }}
              />
            )}

            {shoes && (
              <img
                src={shoes}
                alt="Shoes"
                style={{
                  width: '110px',
                  height: '110px',
                  objectFit: 'contain',
                }}
              />
            )}
          </div>
        )}
      </div>

      {/* ACTION BUTTONS */}
      <div
        style={{
          marginTop: '16px',
          display: 'flex',
          gap: '12px',
          justifyContent: 'center',
        }}
      >
        {onSave && (
          <button
            onClick={handleSave}
            style={{
              background: '#6366f1',
              color: '#fff',
              padding: '10px 16px',
              borderRadius: '10px',
              fontWeight: 600,
              fontSize: '14px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            💾 Save Outfit
          </button>
        )}

        {onDelete && (
          <button
            onClick={onDelete}
            style={{
              background: '#ef4444',
              color: '#fff',
              padding: '10px 16px',
              borderRadius: '10px',
              fontWeight: 600,
              fontSize: '14px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            🗑 Delete
          </button>
        )}
      </div>

      {/* REASON */}
      {outfit.reason && (
        <p
          style={{
            marginTop: '14px',
            fontSize: '14px',
            color: '#555',
            lineHeight: 1.5,
            textAlign: 'center',
          }}
        >
          {outfit.reason}
        </p>
      )}
    </div>
  );
}
