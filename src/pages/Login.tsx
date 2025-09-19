import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password === "matthew") {
      console.log("Login successful");
      navigate("/");
    } else {
      console.log("Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* BBB Logo */}
        <div className="text-center">
          <h1 className="text-6xl font-bold bg-gradient-animated bg-clip-text text-transparent mb-2 tracking-wider animate-beer-flow animate-bbb-glow bg-[length:200%_200%]">
            BBB
          </h1>
          <div className="w-20 h-1 bg-gradient-animated mx-auto rounded-full animate-beer-flow bg-[length:200%_200%]"></div>
        </div>

        {/* Login Form */}
        <div className="space-y-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-sm font-medium bg-gradient-animated bg-clip-text text-transparent animate-beer-flow bg-[length:200%_200%]">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-primary focus:border-primary transition-all duration-200"
                placeholder="Enter your username"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium bg-gradient-animated bg-clip-text text-transparent animate-beer-flow bg-[length:200%_200%]">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-primary focus:border-primary transition-all duration-200"
                placeholder="Enter your password"
                required
              />
            </div>

            <Button
              onClick={handleSubmit}
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:opacity-90 font-semibold"
            >
              Send It
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;