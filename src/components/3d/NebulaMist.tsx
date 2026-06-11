"use client";

export default function NebulaMist() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Primary nebula blob - cyan */}
      <div
        className="absolute rounded-full opacity-20 blur-[120px]"
        style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, hsl(185, 100%, 50%) 0%, transparent 70%)',
          top: '10%',
          left: '15%',
          animation: 'float-orbit 25s ease-in-out infinite',
        }}
      />

      {/* Secondary nebula blob - magenta */}
      <div
        className="absolute rounded-full opacity-15 blur-[100px]"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, hsl(300, 100%, 50%) 0%, transparent 70%)',
          top: '50%',
          right: '10%',
          animation: 'float-orbit 30s ease-in-out infinite reverse',
        }}
      />

      {/* Tertiary nebula blob - purple */}
      <div
        className="absolute rounded-full opacity-10 blur-[140px]"
        style={{
          width: '700px',
          height: '700px',
          background: 'radial-gradient(circle, hsl(258, 90%, 66%) 0%, transparent 70%)',
          bottom: '10%',
          left: '40%',
          animation: 'float-orbit 35s ease-in-out infinite',
          animationDelay: '-10s',
        }}
      />

      {/* Small accent blob - blue */}
      <div
        className="absolute rounded-full opacity-10 blur-[80px]"
        style={{
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, hsl(217, 91%, 60%) 0%, transparent 70%)',
          top: '70%',
          left: '5%',
          animation: 'float-orbit 20s ease-in-out infinite',
          animationDelay: '-5s',
        }}
      />

      {/* Faint star field dots (CSS only) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 10% 20%, hsla(185, 100%, 80%, 0.4) 50%, transparent 50%),
            radial-gradient(1px 1px at 30% 70%, hsla(300, 100%, 80%, 0.3) 50%, transparent 50%),
            radial-gradient(1px 1px at 50% 40%, hsla(185, 100%, 80%, 0.4) 50%, transparent 50%),
            radial-gradient(1px 1px at 70% 10%, hsla(258, 90%, 80%, 0.3) 50%, transparent 50%),
            radial-gradient(1px 1px at 90% 60%, hsla(185, 100%, 80%, 0.4) 50%, transparent 50%),
            radial-gradient(1px 1px at 20% 90%, hsla(185, 100%, 80%, 0.3) 50%, transparent 50%),
            radial-gradient(1px 1px at 60% 85%, hsla(300, 100%, 80%, 0.3) 50%, transparent 50%),
            radial-gradient(1px 1px at 80% 30%, hsla(185, 100%, 80%, 0.4) 50%, transparent 50%),
            radial-gradient(1.5px 1.5px at 15% 50%, hsla(185, 100%, 80%, 0.5) 50%, transparent 50%),
            radial-gradient(1.5px 1.5px at 85% 80%, hsla(258, 90%, 80%, 0.4) 50%, transparent 50%),
            radial-gradient(1px 1px at 45% 15%, hsla(185, 100%, 80%, 0.3) 50%, transparent 50%),
            radial-gradient(1px 1px at 75% 55%, hsla(300, 100%, 80%, 0.3) 50%, transparent 50%)
          `,
        }}
      />
    </div>
  );
}
