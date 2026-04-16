import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "../contexts/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(formData.email, formData.password);

    if (result.success) {
      navigate("/");
    } else {
      setError(result.message);
    }

    setLoading(false);
  };



  return (
    <div className="min-h-screen bg-green-50 flex flex-col bg-[url(/tampilan_login_register.png)] bg-cover bg-top">


      {/* Illustration placeholder */}
      <div className="flex-1 flex items-center justify-center">
        <div className="w-64 h-48 flex items-center justify-center">
          {/* <svg className="w-48 h-48 text-green-900/20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
          </svg> */}
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-t-[50px] shadow-[0px_0px_15px_0px_rgba(0,0,0,0.25)] px-6 py-8">
        <div className="flex flex-col items-center gap-6">
          <h1 className="text-center text-green-900 text-2xl font-bold font-['Poppins']">
            Login
          </h1>

          {error && (
            <div className="w-full p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
            {/* Email Input */}
            <div className="h-14 px-4 bg-white rounded-2xl border border-slate-400 flex items-center gap-3">
              <Mail className="w-5 h-5 text-neutral-400" />
              <Input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="border-0 p-0 h-auto text-sm font-normal font-['Poppins'] placeholder:text-slate-400 focus-visible:ring-0"
                required
              />
            </div>

            {/* Password Input */}
            <div className="h-14 px-4 bg-white rounded-2xl border border-slate-400 flex items-center gap-3">
              <Lock className="w-5 h-5 text-neutral-400" />
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="border-0 p-0 h-auto flex-1 text-sm font-normal font-['Poppins'] placeholder:text-slate-400 focus-visible:ring-0"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-neutral-400"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Remember Me + Forgot Password */}
            <div className="flex items-center justify-between px-1 -mt-2">
              {/* Remember Me */}
              <label className="flex items-center gap-2 text-xs text-slate-600 font-['Poppins']">
                <input
                  type="checkbox"
                  checked={formData.remember}
                  onChange={(e) =>
                    setFormData({ ...formData, remember: e.target.checked })
                  }
                  className="w-4 h-4 rounded-md border-slate-400 text-green-900 focus:ring-green-800"
                />
                Remember Me
              </label>

              {/* Forgot Password - Hidden as feature not implemented */}
              {/* <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="text-xs text-green-900 hover:underline font-['Poppins']"
              >
                Forgot Password?
              </button> */}
            </div>


            {/* Submit Button */}
            <div className="flex justify-center pt-4">
              <Button
                type="submit"
                disabled={loading}
                className="w-44 h-11 rounded-full bg-green-900 text-white text-base font-semibold font-['Poppins'] hover:bg-green-800"
              >
                {loading ? "Loading..." : "LOGIN"}
              </Button>
            </div>
          </form>

          {/* Register Link */}
          <p className="text-center text-[10px] font-normal font-['Poppins']">
            <span className="text-blue-950">Belum punya akun? </span>
            <span
              className="text-green-900 cursor-pointer hover:underline"
              onClick={() => navigate("/register")}
            >
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
