import { Stethoscope } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

const Logo = ({ size = "md", showText = true }: LogoProps) => {
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-14 h-14",
    lg: "w-16 h-16",
  };

  const iconSizes = {
    sm: 20,
    md: 28,
    lg: 32,
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className="flex items-center gap-3">
      <div className={`${sizeClasses[size]} gradient-primary rounded-xl flex items-center justify-center shadow-lg`}>
        <Stethoscope size={iconSizes[size]} className="text-primary-foreground" />
      </div>
      {showText && (
        <span className={`${textSizes[size]} font-bold text-foreground`}>DigiDocs</span>
      )}
    </div>
  );
};

export default Logo;
