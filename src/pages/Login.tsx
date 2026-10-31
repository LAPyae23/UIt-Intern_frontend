import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useRole } from '@/contexts/RoleContext';
import { getApiErrorMessage } from '@/lib/utils';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

export default function Login() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, isAuthenticated, currentRole } = useRole();

  useEffect(() => {
    if (isAuthenticated && currentRole) {
      navigate(currentRole === 'student' ? '/student' : currentRole === 'admin' ? '/admin' : '/company', { replace: true });
    }
  }, [isAuthenticated, currentRole, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/api/v1/user/signIn`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      let data: { message?: string; role?: string; user?: Record<string, unknown>; access_token?: string; accessToken?: string; token?: string; refresh_token?: string; refreshToken?: string } = {};
      try {
        const text = await response.text();
        data = text ? JSON.parse(text) : {};
      } catch {
        toast.error(response.ok ? t('auth.invalidResponse') : t('auth.invalidCredentials'));
        return;
      }

      if (response.ok) {
        const userRole = (data.role ?? 'student') as 'student' | 'admin' | 'company';
        const user = (data.user ?? {}) as Record<string, unknown>;
        const userId = (user.id ?? data.user.user_id ?? '') as string;
        const userEmail = (user.email ?? email) as string;
        const token = data.access_token ?? data.accessToken ?? data.token ?? '';
        const refreshToken = data.refresh_token ?? data.refreshToken;

        login(userRole, {
          id: userId,
          email: userEmail,
          name: (user.user_metadata as Record<string, unknown>)?.username as string ?? (user.email as string) ?? email,
          accessToken: token,
          refreshToken,
        });

        toast.success(`${t('auth.welcomeBack')} Logged in as ${userRole}`);

        if (userRole === 'student') {
          navigate('/student');
        } else if (userRole === 'admin') {
          navigate('/admin');
        } else if (userRole === 'company') {
          navigate('/company');
        } else {
          navigate('/student');
        }
      } else {
        toast.error(getApiErrorMessage(data, t('auth.invalidCredentials')));
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Network or server error';
      toast.error(msg.includes('Failed to fetch') || msg.includes('NetworkError')
        ? t('auth.cannotReachServer')
        : t('auth.serverError'));
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="relative flex min-h-screen items-center justify-center p-4 bg-muted/50">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher variant="outline" size="default" />
      </div>
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-4">
          <div className="flex justify-center">
            <img src="/uit-logo.png" alt="UiT" className="h-16 w-16 object-contain" />
          </div>
          <CardTitle className="text-2xl text-center">{t('common.appName')}</CardTitle>
          <p className="text-sm text-center text-muted-foreground">{t('auth.signInSubtitle')}</p>
        </CardHeader>
        <CardContent>
          {import.meta.env.VITE_DEMO_MODE === 'true' && (
            <div className="mb-4 space-y-2 rounded-lg border p-3">
              <p className="text-sm text-center text-muted-foreground">Try the demo, no account needed</p>
              <div className="grid grid-cols-3 gap-2">
                {(['student', 'company', 'admin'] as const).map((role) => (
                  <Button
                    key={role}
                    type="button"
                    variant="outline"
                    className="capitalize"
                    onClick={() => login(role, { id: `demo-${role}`, email: `${role}@demo.uit`, name: `Demo ${role}`, accessToken: 'demo-token' })}
                  >
                    {role}
                  </Button>
                ))}
              </div>
            </div>
          )}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">{t('auth.emailLabel')}</label>
              <Input 
                type="email" 
                placeholder={t('auth.emailPlaceholder')} 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">{t('auth.passwordLabel')}</label>
              <Input 
                type="password" 
                placeholder={t('auth.passwordPlaceholder')} 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? t('auth.signingIn') : t('auth.signIn')}
            </Button>
            <div className="text-center text-sm text-muted-foreground mt-4">
              {t('auth.noAccount')}{' '}
              <Link to="/register" className="text-primary hover:underline">
                {t('auth.registerHere')}
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}