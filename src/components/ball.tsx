/** White cricket ball, drawn around 0,0 with a radius of 30. */
export function Ball() {
  return (
    <g>
      <circle r="30" fill="#fff" />
      <path d="M-30 0A30 30 0 0 0 30 0A34 22 0 0 1 -30 0Z" fill="#d5dcec" />
      <g stroke="#0a1636" fill="none" strokeLinecap="round">
        <path d="M-9 -28Q4 0 -9 28M9 -28Q22 0 9 28" strokeWidth="1.6" strokeDasharray="3 3.4" />
        <path d="M0 -30Q13 0 0 30" strokeWidth="2.6" />
      </g>
    </g>
  );
}
