import { Map, ChevronDown, ChevronUp } from 'lucide-react';
import { ROOMS, getRoomById } from '../data/galleryData';
import { useGalleryStore } from '../store/useGalleryStore';

export function FloorPlanMinimap() {
  const activeRoomId = useGalleryStore((s) => s.activeRoomId);
  const setActiveRoom = useGalleryStore((s) => s.setActiveRoom);
  const isCollapsed = useGalleryStore((s) => s.isMinimapCollapsed);
  const toggleMinimap = useGalleryStore((s) => s.toggleMinimap);

  const activeRoom = getRoomById(activeRoomId);

  return (
    <aside
      aria-label="Interactive gallery floor plan"
      className="glass-panel fixed bottom-20 left-4 z-20 hidden w-[248px] overflow-hidden rounded-2xl transition-all duration-300 sm:bottom-5 sm:left-6 md:block"
    >
      {/* Header bar */}
      <button
        type="button"
        onClick={toggleMinimap}
        aria-expanded={!isCollapsed}
        className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left transition hover:bg-white/50"
      >
        <div className="flex items-center gap-2">
          <Map className="h-3.5 w-3.5 text-gallery-gold" aria-hidden="true" />
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gallery-muted">
              Floor Plan
            </p>
            <p className="font-serif text-sm font-semibold leading-tight text-gallery-ink">
              {activeRoom.name}
            </p>
          </div>
        </div>
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-gallery-ink/10 bg-white/70 text-gallery-muted">
          {isCollapsed ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </span>
      </button>

      {/* Collapsible SVG Map */}
      {!isCollapsed && (
        <div className="animate-fade-in border-t border-gallery-ink/8 px-3 pb-3 pt-2.5">
          <svg
            viewBox="0 0 100 100"
            className="h-[150px] w-full select-none"
            role="img"
            aria-label="Museum four-wing floor plan"
          >
            {/* Outer architectural footprint */}
            <rect
              x="4"
              y="7"
              width="92"
              height="88"
              rx="6"
              fill="#f5f0e7"
              stroke="rgba(28,25,23,0.14)"
              strokeWidth="0.9"
            />

            {/* Connecting central gallery corridors */}
            <line
              x1="46"
              y1="29"
              x2="54"
              y2="29"
              stroke="rgba(176,136,82,0.55)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="46"
              y1="73"
              x2="54"
              y2="73"
              stroke="rgba(176,136,82,0.55)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="27"
              y1="46"
              x2="27"
              y2="56"
              stroke="rgba(176,136,82,0.55)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="73"
              y1="46"
              x2="73"
              y2="56"
              stroke="rgba(176,136,82,0.55)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />

            {/* Clickable wings */}
            {ROOMS.map((room) => {
              const isActive = room.id === activeRoomId;
              const { x, y, width, height, labelX, labelY } = room.mapPosition;
              const shortLabel =
                room.name.length > 13 ? room.name.split(' ')[0] : room.name;

              return (
                <g
                  key={room.id}
                  onClick={() => setActiveRoom(room.id, true)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Go to ${room.name} wing`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveRoom(room.id, true);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={x}
                    y={y}
                    width={width}
                    height={height}
                    rx="4"
                    fill={isActive ? '#1c1917' : '#ffffff'}
                    fillOpacity={isActive ? 0.92 : 0.88}
                    stroke={isActive ? '#b08852' : 'rgba(28,25,23,0.16)'}
                    strokeWidth={isActive ? 1.4 : 0.8}
                    className="transition-all duration-300"
                  />
                  <text
                    x={labelX}
                    y={labelY - 3}
                    textAnchor="middle"
                    fontSize="4.2"
                    fontWeight="600"
                    letterSpacing="0.4"
                    fill={isActive ? '#d6b27c' : '#8a8177'}
                  >
                    {room.wingCode.toUpperCase()}
                  </text>
                  <text
                    x={labelX}
                    y={labelY + 4.5}
                    textAnchor="middle"
                    fontSize="5.4"
                    fontWeight="600"
                    fill={isActive ? '#faf8f4' : '#1c1917'}
                  >
                    {shortLabel}
                  </text>
                </g>
              );
            })}

            {/* Animated Visitor Location Dot */}
            <g
              style={{
                transform: `translate(${activeRoom.mapPosition.labelX}px, ${activeRoom.mapPosition.y + activeRoom.mapPosition.height - 6}px)`,
                transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <circle r="4.6" fill="#b08852" fillOpacity="0.28">
                <animate
                  attributeName="r"
                  values="3.4;6;3.4"
                  dur="2.2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="fill-opacity"
                  values="0.45;0.08;0.45"
                  dur="2.2s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle r="2.3" fill="#e5be76" stroke="#1c1917" strokeWidth="0.7" />
            </g>
          </svg>

          <p className="mt-1 text-center text-[10px] text-gallery-muted">
            Click any wing to move · {activeRoom.wingCode}
          </p>
        </div>
      )}
    </aside>
  );
}
