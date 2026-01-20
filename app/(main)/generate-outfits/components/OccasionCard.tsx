'use client';

interface Props {
  title: string;
  emoji: string;
  desc: string;
  selected: boolean;
  onClick: () => void;
}

export default function OccasionCard({
  title,
  emoji,
  desc,
  selected,
  onClick,
}: Props) {
  return (
    <div
      onClick={onClick}
      className={`
        group cursor-pointer rounded-2xl p-4 transition-all duration-300
        border backdrop-blur-xl
        ${
          selected
            ? 'bg-white/20 border-pink-400 shadow-[0_0_25px_rgba(255,0,150,0.5)] scale-[1.05]'
            : 'bg-white/5 border-white/20 hover:bg-white/10 hover:scale-[1.03]'
        }
      `}
    >
      <div className="flex items-center gap-3 mb-2">
        <span className="text-3xl">{emoji}</span>
        <span className="text-white font-semibold text-lg">{title}</span>
      </div>
      <p className="text-white/60 text-sm leading-snug">
        {desc}
      </p>
    </div>
  );
}
