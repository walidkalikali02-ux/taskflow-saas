import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Loader2, ShieldCheck, ArrowLeft, KeyRound } from 'lucide-react';

export function MFAPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [useRecovery, setUseRecovery] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const recoveryCodeInput = e.currentTarget.elements.namedItem('recoveryCode');
    const recoveryCodeValue =
      recoveryCodeInput instanceof HTMLInputElement ? recoveryCodeInput.value : '';
    const codeToVerify = useRecovery ? recoveryCodeValue : code;

    if (!codeToVerify || (codeToVerify.length < 6 && !useRecovery)) {
      setError('Please enter the complete code');
      setIsLoading(false);
      return;
    }

    try {
      // Simulate MFA verification
      await new Promise(resolve => setTimeout(resolve, 1500));
      navigate('/');
    } catch {
      setError('Invalid code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 w-full max-w-sm mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 ring-8 ring-primary/5">
          {useRecovery ? (
            <KeyRound className="h-8 w-8 text-primary" />
          ) : (
            <ShieldCheck className="h-8 w-8 text-primary" />
          )}
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {useRecovery ? t('auth.recoveryCode') : t('auth.mfaTitle')}
        </h1>
        <p className="text-sm text-muted-foreground">
          {useRecovery 
            ? 'Enter your emergency recovery code to access your account' 
            : t('auth.mfaDescription')
          }
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {useRecovery ? (
          <div className="space-y-2">
            <Label htmlFor="recoveryCode">{t('auth.recoveryCode')}</Label>
            <Input
              id="recoveryCode"
              name="recoveryCode"
              placeholder="Enter recovery code"
              className="text-center tracking-widest font-mono uppercase"
            />
          </div>
        ) : (
          <div className="flex justify-center py-2">
            <InputOTP
              maxLength={6}
              value={code}
              onChange={(value) => setCode(value)}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>
        )}

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t('app.loading')}
            </>
          ) : (
            t('auth.verify')
          )}
        </Button>
      </form>

      <div className="space-y-4 pt-2">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
          </div>
        </div>

        <div className="text-center space-y-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setUseRecovery(!useRecovery);
              setError(null);
              setCode('');
            }}
            className="w-full text-muted-foreground hover:text-primary"
          >
            {useRecovery ? 'Use Authenticator App' : t('auth.useRecoveryCode')}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/login')}
            className="w-full text-muted-foreground hover:text-foreground group"
          >
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            {t('auth.backToLogin')}
          </Button>
        </div>
      </div>
    </div>
  );
}
