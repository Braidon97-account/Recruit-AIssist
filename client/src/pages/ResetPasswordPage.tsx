import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Eye, EyeOff } from "lucide-react";

interface ResetPasswordPageProps {
  onResetComplete: () => void;
}

export default function ResetPasswordPage({ onResetComplete }: ResetPasswordPageProps) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      console.error("Passwords do not match");
      return;
    }
    
    console.log("Password reset submitted");
    setIsSubmitted(true);
    
    // Auto-redirect after 3 seconds
    setTimeout(() => {
      onResetComplete();
    }, 3000);
  };

  const passwordsMatch = newPassword === confirmPassword && confirmPassword !== "";
  const passwordValid = newPassword.length >= 8;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-8">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xl">RA</span>
          </div>
          <h1 className="text-2xl font-semibold">Recruit AIssist</h1>
        </div>

        {!isSubmitted ? (
          <>
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold mb-2">Reset your password</h2>
              <p className="text-sm text-muted-foreground">
                Enter your new password below. Make sure it meets the security requirements.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="new-password">New Password</Label>
                <div className="relative">
                  <Input
                    id="new-password"
                    type={showNewPassword ? "text" : "password"}
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={8}
                    data-testid="input-new-password"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    data-testid="button-toggle-new-password"
                  >
                    {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Minimum 8 characters
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <div className="relative">
                  <Input
                    id="confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    data-testid="input-confirm-password"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    data-testid="button-toggle-confirm-password"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {confirmPassword && !passwordsMatch && (
                  <p className="text-xs text-destructive">
                    Passwords do not match
                  </p>
                )}
                {confirmPassword && passwordsMatch && (
                  <p className="text-xs text-green-600 dark:text-green-400">
                    Passwords match
                  </p>
                )}
              </div>

              <Button 
                type="submit" 
                className="w-full h-12"
                disabled={!passwordValid || !passwordsMatch}
                data-testid="button-reset-password"
              >
                Reset Password
              </Button>
            </form>
          </>
        ) : (
          <>
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <h2 className="text-xl font-semibold mb-2">Password reset successful</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Your password has been reset successfully. You can now sign in with your new password.
              </p>
              <p className="text-xs text-muted-foreground">
                Redirecting to sign in page...
              </p>
            </div>

            <Button 
              onClick={onResetComplete}
              className="w-full h-12"
              data-testid="button-go-to-login"
            >
              Sign In Now
            </Button>
          </>
        )}
      </Card>
    </div>
  );
}
