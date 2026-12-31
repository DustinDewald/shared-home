import { useState, type SubmitEvent } from 'react';
import { Card } from '../../components/ui/card/card';
import Textfield from '../../components/input/textfield/textfield';
import Button from '../../components/input/button/button';
import { useAuth } from '../../context/authContext';

interface LoginFormProps {
  onSuccess: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: SubmitEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await login(email, password);
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login fehlgeschlagen');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card type="square" width={'50%'} innerLayout="columnStart">
      <h1 style={{ marginTop: 0, marginBottom: 24 }}>Login</h1>

      {error && <p style={{ color: 'red', marginBottom: 16 }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Textfield value={email} setValue={setEmail} label="Email" />
        <Textfield value={password} isPassword={true} setValue={setPassword} label="Passwort" />
        <Button type="submit" text={isSubmitting ? 'Lädt...' : 'Einloggen'} handleClick={() => {}} />
      </form>
    </Card>
  );
}
