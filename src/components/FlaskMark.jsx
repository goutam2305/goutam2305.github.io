// The GOUTAM Lab flask, drawn on a 14 x 13 pixel grid so it stays crisp at any size.
// Glass uses the text colour of the current theme, the liquid is amber and the G uses the accent colour.
const FLASK = [
  '....######....',
  '.....#..#.....',
  '.....#..#.....',
  '.....#..#.....',
  '....##..##....',
  '...##aaaa##...',
  '..##aaaaaa##..',
  '.##aaaaaaaa##.',
  '##aaaaaaaaaa##',
  '#aaaaaaaaaaaa#',
  '#aaaaaaaaaaaa#',
  '##aaaaaaaaaa##',
  '.############.',
];
const G = ['.####.', '#.....', '#..###', '#....#', '.####.'];

const path = (test) => FLASK.flatMap((row, y) => [...row].map((ch, x) => (test(ch, x, y) ? `M${x} ${y}h1v1h-1z` : ''))).join('');
const isG = (x, y) => G[y - 6]?.[x - 4] === '#';
const GLASS = path((ch) => ch === '#');
const LIQUID = path((ch, x, y) => ch === 'a' && !isG(x, y));
const LETTER = path((ch, x, y) => ch === 'a' && isG(x, y));

export function FlaskMark({ className }) {
  return (
    <svg className={className} viewBox="0 0 14 13" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <path className="flask-glass" d={GLASS} />
      <path className="flask-liquid" d={LIQUID} />
      <path className="flask-letter" d={LETTER} />
    </svg>
  );
}
