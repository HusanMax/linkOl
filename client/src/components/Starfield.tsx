/** Static seeded positions avoid layout shifts; only four layers animate opacity. */
const layers = Array.from({ length: 4 }, (_, layer) => {
  let seed = 127 + layer * 997;
  const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  return Array.from({ length: 54 }, (_, index) => ({
    x: random() * 1440,
    y: random() * 1000,
    radius: index % 13 === 0 ? 1.7 : 0.65 + random() * 0.7,
    opacity: 0.65 + random() * 0.35,
    warm: index % 7 === 0,
    glow: index % 13 === 0,
  }));
});
export function Starfield() {
  return <div className="starfield" aria-hidden="true">
    <svg viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice" focusable="false">
      {layers.map((stars, layer) => <g className={`star-layer star-layer-${layer}`} key={layer}>
        {stars.map((star, index) => <g key={index} opacity={star.opacity}>
          {star.glow && <circle cx={star.x} cy={star.y} r={star.radius * 3} fill={star.warm ? '#d8c9aa' : '#c0d5ed'} opacity=".2"/>}
          <circle cx={star.x} cy={star.y} r={star.radius} fill={star.warm ? '#f5e4bf' : '#e3efff'}/>
        </g>)}
      </g>)}
    </svg>
  </div>;
}
