export function CaviarLogo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 200 200" 
      className={className}
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Vinyl Record Base */}
      <circle cx="100" cy="100" r="85" fill="#1a1a1a" stroke="#1a1a1a" strokeWidth="2"/>
      <circle cx="100" cy="100" r="75" fill="none" stroke="#E8D7B5" strokeWidth="1" opacity="0.3"/>
      <circle cx="100" cy="100" r="60" fill="none" stroke="#E8D7B5" strokeWidth="1" opacity="0.3"/>
      <circle cx="100" cy="100" r="45" fill="none" stroke="#E8D7B5" strokeWidth="1" opacity="0.3"/>
      
      {/* Center Label Circle */}
      <circle cx="100" cy="100" r="35" fill="#E8D7B5"/>
      
      {/* Caviar Dots/Eggs Pattern in Center */}
      <circle cx="90" cy="90" r="3.5" fill="#1a1a1a"/>
      <circle cx="110" cy="90" r="3.5" fill="#1a1a1a"/>
      <circle cx="90" cy="110" r="3.5" fill="#1a1a1a"/>
      <circle cx="110" cy="110" r="3.5" fill="#1a1a1a"/>
      <circle cx="100" cy="100" r="3.5" fill="#1a1a1a"/>
      <circle cx="80" cy="100" r="3" fill="#1a1a1a"/>
      <circle cx="120" cy="100" r="3" fill="#1a1a1a"/>
      <circle cx="100" cy="80" r="3" fill="#1a1a1a"/>
      <circle cx="100" cy="120" r="3" fill="#1a1a1a"/>
      <circle cx="95" cy="95" r="2.5" fill="#1a1a1a"/>
      <circle cx="105" cy="95" r="2.5" fill="#1a1a1a"/>
      <circle cx="95" cy="105" r="2.5" fill="#1a1a1a"/>
      <circle cx="105" cy="105" r="2.5" fill="#1a1a1a"/>
      
      {/* Outer Ring */}
      <circle cx="100" cy="100" r="87" fill="none" stroke="#1a1a1a" strokeWidth="3"/>
      
      {/* Center Hole */}
      <circle cx="100" cy="100" r="12" fill="#1a1a1a"/>
      <circle cx="100" cy="100" r="10" fill="#E8D7B5"/>
      <circle cx="100" cy="100" r="6" fill="#1a1a1a"/>
    </svg>
  );
}
