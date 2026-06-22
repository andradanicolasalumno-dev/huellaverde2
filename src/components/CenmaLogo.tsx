// @ts-ignore
import logo1 from "./logo1.png";

interface CenmaLogoProps {
  className?: string;
}

export default function CenmaLogo({ className = "w-16 h-16" }: CenmaLogoProps) {
  return (
    <img 
      src={logo1} 
      alt="C.E.N.M.A N° 73 Logo" 
      className={`${className} object-contain`} 
      referrerPolicy="no-referrer"
      id="cenma-logo-img"
    />
  );
}
