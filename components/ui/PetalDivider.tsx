export default function PetalDivider() {
  return (
    <div className="w-full flex justify-center items-center py-2" aria-hidden="true">
      <svg
        viewBox="0 0 600 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-2xl h-10"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Petal 1 */}
        <ellipse cx="100" cy="20" rx="28" ry="12" fill="#EAB5AF" transform="rotate(-15 100 20)" />
        {/* Petal 2 */}
        <ellipse cx="160" cy="20" rx="26" ry="11" fill="#F9EDE8" transform="rotate(10 160 20)" />
        {/* Petal 3 — center */}
        <ellipse cx="220" cy="18" rx="30" ry="13" fill="#EAB5AF" transform="rotate(-8 220 18)" />
        {/* Center dot */}
        <circle cx="300" cy="20" r="5" fill="#D4847A" />
        {/* Petal 4 */}
        <ellipse cx="380" cy="18" rx="30" ry="13" fill="#F9EDE8" transform="rotate(8 380 18)" />
        {/* Petal 5 */}
        <ellipse cx="440" cy="20" rx="26" ry="11" fill="#EAB5AF" transform="rotate(-10 440 20)" />
        {/* Petal 6 */}
        <ellipse cx="500" cy="20" rx="28" ry="12" fill="#F9EDE8" transform="rotate(15 500 20)" />
        {/* Thin line connecting */}
        <line x1="60" y1="20" x2="540" y2="20" stroke="#EDE5E5" strokeWidth="1" />
      </svg>
    </div>
  )
}
