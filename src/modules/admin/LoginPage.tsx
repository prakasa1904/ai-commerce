import React, { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Button } from '../../presentation/components/ui/button';
import { Input } from '../../presentation/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '../../presentation/components/ui/alert';
import { Loader2 } from 'lucide-react';
import BrandWordmark from '../../presentation/components/atoms/BrandWordmark';
import { useAuthContext } from '../../application/providers/AuthProvider';

const LoginPage: React.FC = () => {
  const { login } = useAuthContext();
  const navigate = useNavigate();
  const [email, setEmail] = useState('seller@example.com');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setPending(true);
    try {
      await login(email, password);
      await navigate({ to: '/admin' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted px-4">
      <div className="w-full max-w-md rounded-xl border border-[#E4E7EB] bg-white p-8 shadow-sm">
        <div className="flex justify-center mb-8">
          <BrandWordmark />
        </div>
        <h1 className="text-center text-2xl font-black text-[#31353B]">Welcome back to the market</h1>
        <p className="mt-2 text-center text-sm text-[#6B7280]">Sign in to manage your stalls and produce.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-xs font-black uppercase tracking-wider text-[#6B7280]">Email</span>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              autoFocus
              className="focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2"
            />
          </label>
          <label className="block">
            <span className="text-xs font-black uppercase tracking-wider text-[#6B7280]">Password</span>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2"
            />
          </label>
          {error && (
            <Alert variant="destructive" className="text-left">
              <AlertTitle>Sign in failed</AlertTitle>
              <AlertDescription className="pt-1">{error}</AlertDescription>
            </Alert>
          )}
          <Button
            type="submit"
            className="w-full bg-green text-white hover:bg-green/90 focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-2"
            disabled={pending}
          >
            {pending ? <Loader2 className="h-4 w-4 animate-spin mr-1.5" /> : null}
            Sign in
          </Button>
        </form>

        <p className="mt-5 text-center text-xs text-[#9CA3AF]">
          Demo account · <Link to="/" className="text-green hover:underline underline-offset-4">browse the market</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
