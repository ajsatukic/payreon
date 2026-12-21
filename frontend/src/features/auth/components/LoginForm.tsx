import { useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, UserRound, LockKeyhole, LoaderCircle, AlertCircle } from "lucide-react";

type Props = {
  busy: boolean;
  error: string;
  onLogin: (username: string, password: string) => Promise<void>;
};

export function LoginForm({ busy, error, onLogin }: Props) {
  const [showPassword, setShowPassword] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    void onLogin(String(fields.get("username") ?? ""), String(fields.get("password") ?? ""));
  }

  return (
    <form className="payreon-login-form" onSubmit={submit} aria-busy={busy}>
      <div className="payreon-form-intro">
        <h1>Dobro došli.</h1>
        <p>Prijavite se na svoj Payreon račun.</p>
      </div>
      {error && <div className="payreon-login-error" role="alert"><AlertCircle size={18}/><span>{error}</span></div>}
      <div className="payreon-login-field">
        <label htmlFor="payreon-username">Korisničko ime</label>
        <div className="payreon-input-wrap">
          <UserRound size={19} aria-hidden="true"/>
          <input id="payreon-username" name="username" required autoComplete="username"
            autoCapitalize="none" spellCheck={false} placeholder="Unesite korisničko ime" disabled={busy}/>
        </div>
      </div>
      <div className="payreon-login-field">
        <label htmlFor="payreon-password">Lozinka</label>
        <div className="payreon-input-wrap">
          <LockKeyhole size={19} aria-hidden="true"/>
          <input id="payreon-password" name="password" type={showPassword ? "text" : "password"}
            required autoComplete="current-password" placeholder="Unesite lozinku" disabled={busy}/>
          <button className="payreon-password-toggle" type="button"
            aria-label={showPassword ? "Sakrij lozinku" : "Prikaži lozinku"} aria-controls="payreon-password"
            aria-pressed={showPassword} onClick={() => setShowPassword(!showPassword)} disabled={busy}>
            {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
          </button>
        </div>
      </div>
      <button type="submit" className="payreon-login-submit" disabled={busy}>
        {busy ? <><LoaderCircle className="payreon-spinner" size={19}/> Prijava u toku…</> : <>Prijavi se <ArrowRight size={19}/></>}
      </button>
      <div className="payreon-login-help">
        <p>Problemi s prijavom? Obratite se administratoru sistema.</p>
      </div>
    </form>
  );
}
