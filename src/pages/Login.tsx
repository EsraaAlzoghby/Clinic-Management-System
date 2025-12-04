import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import Logo from "../components/Logo";
import { Button } from "../components/ui/button";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Doctor");
  const [isRoleOpen, setIsRoleOpen] = useState(false);

  const roles = ["Doctor", "Assistant", "Admin"];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "Doctor") {
      navigate("/doctor/queue");
    } else if (role === "Assistant") {
      navigate("/assistant/patients");
    } else if (role === "Admin") {
      navigate("/admin");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="card-medical p-8 animate-fade-in">
          <div className="flex flex-col items-center mb-8">
            <Logo size="lg" showText={false} />
            <h1 className="text-2xl font-bold text-foreground mt-4">DigiDocs</h1>
            <p className="text-primary mt-1">Clinic Management System</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="input-medical"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="input-medical"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Role
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsRoleOpen(!isRoleOpen)}
                  className="input-medical flex items-center justify-between cursor-pointer"
                >
                  <span>{role}</span>
                  <ChevronDown size={20} className={`text-muted-foreground transition-transform ${isRoleOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isRoleOpen && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-10 overflow-hidden">
                    {roles.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => {
                          setRole(r);
                          setIsRoleOpen(false);
                        }}
                        className={`w-full px-4 py-3 text-left hover:bg-secondary transition-colors flex items-center justify-between ${role === r ? 'bg-secondary' : ''}`}
                      >
                        <span>{r}</span>
                        {role === r && (
                          <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <Button type="submit" variant="gradient" size="lg" className="w-full">
              Login
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
