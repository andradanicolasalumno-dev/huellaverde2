// @ts-ignore
import logo2 from "./logo2.png";

interface AgecLogoProps {
  className?: string;
}

export default function AgecLogo({ className = "w-16 h-16" }: AgecLogoProps) {
  return (
    <img 
      src={logo2} 
      alt="AGEC Logo" 
      className={`${className} object-contain`} 
      referrerPolicy="no-referrer"
      id="agec-logo-img"
    />
  );
}
