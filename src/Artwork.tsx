import type { Publication } from './data'

const series = (count: number) => Array.from({ length: count }, (_, i) => i)
const tau = Math.PI * 2

// A projected wire mesh behind the portrait. Its amplitude falls off toward the text.
export function Mesh() {
  const point = (i: number, j: number) => {
    const x = i * 15 + j * 3
    const y = 145 + j * 6 + Math.sin(x / 74 + j * 0.126) * (44 + i * 0.58)
      + Math.cos(x / 60 - j * 0.071) * 26 - i * 0.85
    return [x, y]
  }
  const line = (points: number[][]) => points.map(p => p.join(',')).join(' ')
  return (
    <svg aria-hidden="true" className="mesh" viewBox="0 0 740 380" fill="none">
      <g stroke="currentColor" strokeWidth=".8">
        {series(30).map(j => <polyline key={j} points={line(series(51).map(i => point(i,j)))} />)}
        {series(51).map(i => <polyline opacity=".42" key={i} points={line(series(30).map(j => point(i,j)))} />)}
      </g>
      {series(85).map(i => {
        const [x,y] = point((i*23)%49, (i*7)%29)
        return <circle key={i} cx={x} cy={y} r={i%3 === 0 ? 2.7 : 1.65} fill="currentColor" />
      })}
    </svg>
  )
}

function Network({ hybrid = false }: { hybrid?: boolean }) {
  const layers = (hybrid ? [2, 5, 3, 5, 2] : [3, 5, 6, 4, 2]).map((n, i) =>
    series(n).map(j => [74 + i * 53, 69 + (j - (n - 1)/2) * (n === 6 ? 20 : 24)]))
  return <>
    {layers.slice(1).map((layer, i) => layer.map(([x,y], j) =>
      layers[i].map(([a,b], k) =>
        <line key={[i,j,k].join('-')} x1={x} y1={y} x2={a} y2={b}
          stroke="currentColor" opacity={(j+k)%4 === 0 ? '.68' : '.32'} strokeWidth="1.05" />)))}
    {layers.map((layer, i) => layer.map(([x,y], j) =>
      <g key={i+'-'+j}>
        <circle cx={x} cy={y} r="5.4" fill="var(--tint)" />
        <circle cx={x} cy={y} r="4.8" fill={(i+j)%3 === 0 ? 'var(--node)' : 'currentColor'} stroke="currentColor" strokeWidth="1.1" />
      </g>))}
  </>
}

function Cone() {
  return <g fill="none" stroke="currentColor">
    <path d="M180 126V7M62 100l230-35M106 63l153 53" opacity=".43" strokeDasharray="4 4" />
    <path d="M101 33Q180 73 259 33L180 125Z" fill="currentColor" opacity=".13" />
    {series(24).map(i => <line key={i} x1={180+79*Math.cos(tau*i/24)}
      y1={33+20*Math.sin(tau*i/24)} x2="180" y2="125" opacity=".46" strokeWidth=".85" />)}
    {series(11).map(i => <ellipse key={i} cx="180" cy={33+i*8} rx={79*(1-i*8/92)}
      ry={20*(1-i*8/92)} strokeWidth={i===0 ? 1.6 : 1} opacity={i===0 ? 1 : .55} />)}
    <path d="M92 82L206 59 270 75 156 98Z" fill="var(--node)" fillOpacity=".45" strokeWidth="1.15" />
    <ellipse cx="180" cy="78.5" rx="40.1" ry="10.15" fill="currentColor" fillOpacity=".20" strokeWidth="1.6" />
    <path d="M101 33L180 125 259 33" strokeWidth="1.25" />
  </g>
}

function Surface({ bell = false }: { bell?: boolean }) {
  const project = (i: number, j: number) => {
    const x = i/12-1
    const y = j/12-1
    const z = bell ? 87*Math.exp(-3.65*(x*x+y*y)) : 22*Math.sin(3.6*x-1.5*y) + 18*Math.cos(3*y+1.5*x) + 12*x*x
    return [180+89*x+66*y, (bell ? 101 : 74)+23*y-12*x-z]
  }
  return <g fill="var(--tint)" stroke="currentColor" strokeWidth=".88" strokeLinejoin="round">
    {series(24).map(j => {
      const upper = series(25).map(i => project(i,j))
      const lower = series(25).map(i => project(i,j+1))
      const outline = [...upper,...[...lower].reverse()].map(p => p.join(',')).join(' ')
      return <g key={j}>
        <polygon points={outline} stroke="none" />
        <polygon points={outline} fill="currentColor" fillOpacity={.09+j/100} strokeOpacity=".76" />
        {upper.map(([a,b], i) => <line x1={a} y1={b} x2={lower[i][0]} y2={lower[i][1]} key={i} opacity=".65" />)}
      </g>
    })}
  </g>
}

export function Artwork({ kind }: { kind: Publication['artwork'] }) {
  return <div className={'art ' + kind} aria-hidden="true">
    <svg viewBox="0 0 360 138" fill="none">
      {kind === 'cone' ? <Cone /> : kind === 'surface' || kind === 'smoothing'
        ? <Surface bell={kind === 'smoothing'} /> : <Network hybrid={kind === 'hybrid'} />}
    </svg>
  </div>
}
