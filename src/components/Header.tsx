import { LogOut, ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import Logo from "./Logo";
import { Button } from "./ui/button";

interface HeaderProps {
  showBack?: boolean;
  title?: string;
}

const Header = ({ showBack = false, title }: HeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    navigate("/");
  };

  const isDoctor = location.pathname.includes("doctor");

  return (
    <header className="bg-card border-b border-border px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          {showBack && (
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft size={20} />
            </Button>
          )}
          <Logo size="sm" />
        </div>

        <div className="flex items-center gap-6">
          {title && <span className="text-foreground font-medium">{title}</span>}
          {isDoctor && (
            <span className="text-muted-foreground">Patients Queue</span>
          )}
          <Button variant="ghost" onClick={handleLogout} className="text-muted-foreground hover:text-foreground gap-2">
            <LogOut size={18} />
            <span>Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
