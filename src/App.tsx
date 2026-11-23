import { useState, useEffect, useRef, useCallback } from 'react';

interface PlanetData {
  name: string;
  color: string;
  radius: number; // visual radius in px
  orbitRadius: number; // visual orbit radius in px
  realRadius: string; // actual radius
  distanceFromSun: string; // actual distance
  orbitalPeriod: string; // actual orbital period
  speed: number; // relative speed (Earth = 1)
  description: string;
  emoji: string;
}

const planets: PlanetData[] = [
  {
    name: 'Mercury',
    color: '#b5b5b5',
    radius: 6,
    orbitRadius: 60,
    realRadius: '2,439.7 km',
    distanceFromSun: '57.9 million km',
    orbitalPeriod: '88 days',
    speed: 4.15,
    description: 'The smallest planet and closest to the Sun. It has no atmosphere and extreme temperature variations.',
    emoji: '☿',
  },
  {
    name: 'Venus',
    color: '#e8cda0',
    radius: 10,
    orbitRadius: 95,
    realRadius: '6,051.8 km',
    distanceFromSun: '108.2 million km',
    orbitalPeriod: '225 days',
    speed: 1.62,
    description: 'The hottest planet due to its thick CO₂ atmosphere. It rotates backwards compared to most planets.',
    emoji: '♀',
  },
  {
    name: 'Earth',
    color: '#4da6ff',
    radius: 11,
    orbitRadius: 135,
    realRadius: '6,371 km',
    distanceFromSun: '149.6 million km',
    orbitalPeriod: '365.25 days',
    speed: 1.0,
    description: 'Our home planet — the only known world with liquid water on its surface and life.',
    emoji: '🌍',
  },
  {
    name: 'Mars',
    color: '#e85d3a',
    radius: 8,
    orbitRadius: 175,
    realRadius: '3,389.5 km',
    distanceFromSun: '227.9 million km',
    orbitalPeriod: '687 days',
    speed: 0.53,
    description: 'The Red Planet, with the tallest volcano (Olympus Mons) and deepest canyon in the Solar System.',
    emoji: '♂',
  },
  {
    name: 'Jupiter',
    color: '#d4a574',
    radius: 22,
    orbitRadius: 235,
    realRadius: '69,911 km',
    distanceFromSun: '778.5 million km',
    orbitalPeriod: '11.86 years',
    speed: 0.084,
    description: 'The largest planet — a gas giant with a Great Red Spot storm that has raged for centuries.',
    emoji: '♃',
  },
  {
    name: 'Saturn',
    color: '#f0d68a',
    radius: 19,
    orbitRadius: 300,
    realRadius: '58,232 km',
    distanceFromSun: '1.43 billion km',
    orbitalPeriod: '29.46 years',
    speed: 0.034,
    description: 'Famous for its stunning ring system made of ice and rock particles. It could float in water!',
    emoji: '♄',
  },
  {
    name: 'Uranus',
    color: '#7de8e8',
    radius: 15,
    orbitRadius: 360,
    realRadius: '25,362 km',
    distanceFromSun: '2.87 billion km',
    orbitalPeriod: '84.01 years',
    speed: 0.012,
    description: 'An ice giant that rotates on its side. Its blue-green color comes from methane in its atmosphere.',
    emoji: '♅',
  },
  {
    name: 'Neptune',
    color: '#4169e1',
    radius: 14,
    orbitRadius: 410,
    realRadius: '24,622 km',
    distanceFromSun: '4.50 billion km',
    orbitalPeriod: '164.8 years',
    speed: 0.006,
    description: 'The windiest planet with speeds up to 2,100 km/h. It was the first planet found by mathematical prediction.',
    emoji: '♆',
  },
];

export default function App() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetData | null>(null);
  const [angles, setAngles] = useState<number[]>(planets.map(() => Math.random() * Math.PI * 2));
  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const animate = useCallback((timestamp: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = timestamp;
    const delta = (timestamp - lastTimeRef.current) / 1000;
    lastTimeRef.current = timestamp;

    setAngles(prev => prev.map((angle, i) => {
      const baseSpeed = 0.5; // base angular speed
      return angle + planets[i].speed * baseSpeed * speedMultiplier * delta;
    }));

    animationRef.current = requestAnimationFrame(animate);
  }, [speedMultiplier]);

  useEffect(() => {
    if (isPlaying) {
      lastTimeRef.current = 0;
      animationRef.current = requestAnimationFrame(animate);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, animate]);

  const getPlanetPosition = (index: number) => {
    const planet = planets[index];
    const angle = angles[index];
    const x = Math.cos(angle) * planet.orbitRadius;
    const y = Math.sin(angle) * planet.orbitRadius * 0.4; // elliptical perspective
    return { x, y };
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-hidden relative">
      {/* Star background */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 200 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.7 + 0.3,
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header className="relative z-10 text-center pt-4 pb-2">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-500 bg-clip-text text-transparent">
          🌌 Solar System Explorer
        </h1>
        <p className="text-gray-400 text-sm mt-1">Click on any planet to learn more</p>
      </header>

      {/* Solar System Visualization */}
      <div
        ref={containerRef}
        className="relative flex items-center justify-center"
        style={{ height: 'calc(100vh - 200px)', minHeight: '500px' }}
      >
        {/* Sun */}
        <div className="absolute z-10">
          <div
            className="rounded-full cursor-pointer"
            style={{
              width: 50,
              height: 50,
              background: 'radial-gradient(circle, #fff7a0 0%, #ffcc00 30%, #ff8c00 70%, #ff4500 100%)',
              boxShadow: '0 0 40px 15px rgba(255, 165, 0, 0.5), 0 0 80px 30px rgba(255, 100, 0, 0.3), 0 0 120px 50px rgba(255, 50, 0, 0.15)',
            }}
            onClick={() => setSelectedPlanet(null)}
          />
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs text-yellow-400 font-semibold whitespace-nowrap">
            Sun
          </div>
        </div>

        {/* Orbit paths and planets */}
        {planets.map((planet, index) => {
          const pos = getPlanetPosition(index);
          const isSelected = selectedPlanet?.name === planet.name;

          return (
            <div key={planet.name}>
              {/* Orbit path */}
              <div
                className="absolute rounded-full border border-gray-700/40"
                style={{
                  width: planet.orbitRadius * 2,
                  height: planet.orbitRadius * 2 * 0.4,
                  left: `calc(50% - ${planet.orbitRadius}px)`,
                  top: `calc(50% - ${planet.orbitRadius * 0.4}px)`,
                }}
              />

              {/* Planet */}
              <div
                className="absolute cursor-pointer transition-transform duration-150 hover:scale-125"
                style={{
                  width: planet.radius * 2,
                  height: planet.radius * 2,
                  left: `calc(50% + ${pos.x}px - ${planet.radius}px)`,
                  top: `calc(50% + ${pos.y}px - ${planet.radius}px)`,
                  zIndex: pos.y > 0 ? 20 : 5,
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPlanet(planet);
                }}
              >
                <div
                  className={`w-full h-full rounded-full ${isSelected ? 'ring-2 ring-white ring-offset-2 ring-offset-transparent' : ''}`}
                  style={{
                    background: planet.name === 'Earth'
                      ? `radial-gradient(circle at 35% 35%, #7ec8e3 0%, #4da6ff 30%, #2d7abf 60%, #1a5c3a 80%)`
                      : planet.name === 'Jupiter'
                      ? `linear-gradient(180deg, #d4a574 0%, #c4956a 20%, #b8845c 40%, #d4a574 50%, #c4956a 60%, #b8845c 80%, #d4a574 100%)`
                      : planet.name === 'Saturn'
                      ? `radial-gradient(circle at 35% 35%, #f5e6a3 0%, #f0d68a 40%, #c4a84d 100%)`
                      : `radial-gradient(circle at 35% 35%, ${planet.color}dd 0%, ${planet.color} 50%, ${planet.color}88 100%)`,
                    boxShadow: isSelected
                      ? `0 0 15px 5px ${planet.color}88, 0 0 30px 10px ${planet.color}44`
                      : `0 0 8px 2px ${planet.color}44`,
                  }}
                />
                {/* Saturn's ring */}
                {planet.name === 'Saturn' && (
                  <div
                    className="absolute border-2 border-yellow-300/50 rounded-full"
                    style={{
                      width: planet.radius * 3.2,
                      height: planet.radius * 1.0,
                      left: `calc(50% - ${planet.radius * 1.6}px)`,
                      top: `calc(50% - ${planet.radius * 0.5}px)`,
                      transform: 'rotateX(75deg)',
                    }}
                  />
                )}
                {/* Planet label */}
                <div
                  className="absolute text-[10px] text-center w-16 left-1/2 -translate-x-1/2 font-medium pointer-events-none"
                  style={{ top: planet.radius * 2 + 4, color: planet.color }}
                >
                  {planet.name}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-gray-900/90 backdrop-blur-sm border-t border-gray-700/50 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          {/* Play/Pause */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition-colors font-medium text-sm"
            >
              {isPlaying ? (
                <>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="6" y="4" width="4" height="16" />
                    <rect x="14" y="4" width="4" height="16" />
                  </svg>
                  Pause
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <polygon points="5,3 19,12 5,21" />
                  </svg>
                  Play
                </>
              )}
            </button>
          </div>

          {/* Speed Control */}
          <div className="flex items-center gap-3 flex-1 max-w-xs">
            <label className="text-sm text-gray-300 whitespace-nowrap">Speed:</label>
            <input
              type="range"
              min="0.1"
              max="10"
              step="0.1"
              value={speedMultiplier}
              onChange={(e) => setSpeedMultiplier(parseFloat(e.target.value))}
              className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <span className="text-sm text-indigo-300 font-mono w-12 text-right">
              {speedMultiplier.toFixed(1)}x
            </span>
          </div>

          {/* Quick speed buttons */}
          <div className="flex items-center gap-1">
            {[0.5, 1, 2, 5].map(speed => (
              <button
                key={speed}
                onClick={() => setSpeedMultiplier(speed)}
                className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                  Math.abs(speedMultiplier - speed) < 0.05
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {speed}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Planet Info Panel */}
      {selectedPlanet && (
        <div className="fixed top-16 right-4 z-40 w-80 max-w-[calc(100vw-2rem)] animate-slideIn">
          <div className="bg-gray-900/95 backdrop-blur-md rounded-2xl border border-gray-700/50 shadow-2xl overflow-hidden">
            {/* Header */}
            <div
              className="p-4 relative"
              style={{
                background: `linear-gradient(135deg, ${selectedPlanet.color}22 0%, transparent 60%)`,
              }}
            >
              <button
                onClick={() => setSelectedPlanet(null)}
                className="absolute top-3 right-3 w-7 h-7 rounded-full bg-gray-700/80 hover:bg-gray-600 flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="flex items-center gap-3">
                <div
                  className="w-14 h-14 rounded-full flex-shrink-0"
                  style={{
                    background: `radial-gradient(circle at 35% 35%, ${selectedPlanet.color}dd 0%, ${selectedPlanet.color} 50%, ${selectedPlanet.color}88 100%)`,
                    boxShadow: `0 0 20px 5px ${selectedPlanet.color}44`,
                  }}
                />
                <div>
                  <h2 className="text-xl font-bold" style={{ color: selectedPlanet.color }}>
                    {selectedPlanet.name}
                  </h2>
                  <p className="text-gray-400 text-xs">
                    {selectedPlanet.name === 'Earth' ? 'Our Home Planet' : `Planet #${planets.indexOf(selectedPlanet) + 1} from the Sun`}
                  </p>
                </div>
              </div>
            </div>

            {/* Info Grid */}
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <InfoCard
                  icon="📏"
                  label="Radius"
                  value={selectedPlanet.realRadius}
                />
                <InfoCard
                  icon="☀️"
                  label="Distance from Sun"
                  value={selectedPlanet.distanceFromSun}
                />
                <InfoCard
                  icon="🔄"
                  label="Orbital Period"
                  value={selectedPlanet.orbitalPeriod}
                />
                <InfoCard
                  icon="⚡"
                  label="Relative Speed"
                  value={`${selectedPlanet.speed.toFixed(2)}x Earth`}
                />
              </div>

              {/* Description */}
              <div className="bg-gray-800/50 rounded-xl p-3 mt-3">
                <p className="text-gray-300 text-sm leading-relaxed">
                  {selectedPlanet.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Planet Quick Nav */}
      <div className="fixed top-16 left-4 z-30 hidden md:block">
        <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl border border-gray-700/50 p-2 space-y-1">
          <p className="text-[10px] text-gray-500 uppercase tracking-wider px-2 pt-1">Planets</p>
          {planets.map(planet => (
            <button
              key={planet.name}
              onClick={() => setSelectedPlanet(planet)}
              className={`flex items-center gap-2 w-full px-2 py-1.5 rounded-lg text-left text-sm transition-colors ${
                selectedPlanet?.name === planet.name
                  ? 'bg-gray-700/80'
                  : 'hover:bg-gray-700/40'
              }`}
            >
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: planet.color }}
              />
              <span className="text-gray-300 text-xs">{planet.name}</span>
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #6366f1;
          cursor: pointer;
          border: 2px solid #818cf8;
        }
        input[type="range"]::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #6366f1;
          cursor: pointer;
          border: 2px solid #818cf8;
        }
      `}</style>
    </div>
  );
}

function InfoCard({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="bg-gray-800/60 rounded-xl p-2.5">
      <div className="flex items-center gap-1.5 mb-1">
        <span className="text-sm">{icon}</span>
        <span className="text-[10px] text-gray-500 uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-sm font-semibold text-gray-200">{value}</p>
    </div>
  );
}
