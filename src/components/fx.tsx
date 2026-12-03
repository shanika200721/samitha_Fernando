import { Photo, type PhotoName } from "./photo";

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;

/** Headline whose words climb out of a mask when it scrolls into view. */
export function Title({ children, className = "" }: { children: string; className?: string }) {
  return (
    <h2 className={`h-xl ${className}`} data-r>
      {children.split(" ").map((w, i) => (
        <span key={i}>
          <span className="mask">
            <span className="up" style={{ "--i": i } as Vars}>
              {w}
            </span>
          </span>{" "}
        </span>
      ))}
    </h2>
  );
}

/** Same climb, letter by letter. Screen readers get the plain text. */
export function Letters({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <>
      <span className="sr-only">{text} </span>
      <span aria-hidden="true" className="whitespace-nowrap">
        {[...text].map((c, i) =>
          c === " " ? (
            " "
          ) : (
            <span key={i} className="mask">
              <span className="up" style={{ "--i": (from + i) * 0.55 } as Vars}>
                {c}
              </span>
            </span>
          ),
        )}
      </span>
    </>
  );
}

/** Photo uncovered in five stair-step columns. `cover` is the colour of the section behind it. */
export function Blinds({
  name,
  alt,
  vw,
  img = "w-full",
  className = "",
  cover = "var(--color-paper)",
}: {
  name: PhotoName;
  alt: string;
  vw?: string;
  img?: string;
  className?: string;
  cover?: string;
}) {
  return (
    <div className={`blinds ${className}`} data-r style={{ "--cover": cover } as Vars}>
      <Photo name={name} alt={alt} vw={vw} className={img} />
      <span aria-hidden="true" className="slats">
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} style={{ "--i": i } as Vars} />
        ))}
      </span>
    </div>
  );
}

/** Parabola edge on top of a section. It flattens as the section arrives. */
export function Arc({ color }: { color: string }) {
  return (
    <svg className="arc" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 10.2Q50 -10 100 10.2Z" fill={color} />
    </svg>
  );
}

/** Stadium floodlights sweeping slowly. */
export function Beams() {
  return (
    <div className="beams" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}

export function Orbits() {
  return (
    <svg viewBox="-300 -300 600 600" className="orbits" aria-hidden="true">
      {[110, 195, 285].map((r, i) => (
        <g key={r} className="spin" style={{ "--s": `${16 + i * 12}s`, "--w": i % 2 ? "reverse" : "normal" } as Vars}>
          <circle r={r} fill="none" stroke="var(--color-mist)" strokeOpacity=".35" strokeWidth="1.5" />
          <circle cx={r} r={[9, 14, 7][i]} fill={i === 1 ? "#fff" : "var(--color-sun)"} />
        </g>
      ))}
      <circle r="48" fill="var(--color-sun)" />
      <text textAnchor="middle" y="20" fill="var(--color-ink)" className="font-sans text-[64px] font-bold">
        π
      </text>
    </svg>
  );
}

/** Opening: the curve is drawn, then a stair-step curtain lifts. CSS only, so it can never get stuck. */
export function Curtain() {
  return (
    <div className="curtain" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <i key={i} style={{ "--i": i } as Vars} />
      ))}
      <svg viewBox="0 0 400 220">
        <path pathLength="1" d="M40 200Q200 -160 360 200" fill="none" stroke="var(--color-ink)" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  );
}
