import type { ReactNode } from "react";
import { LoginBrand } from "../features/auth/components/LoginBrand";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="payreon-login">
      <section className="payreon-login-art" aria-label="Payreon — sistem za evidenciju isplata">
        <LoginBrand/>
        <div className="payreon-login-orbits" aria-hidden="true">
          <div className="payreon-orbit orbit-one"/>
          <div className="payreon-orbit orbit-two"/>
          <div className="payreon-orbit orbit-three"/>
          <div className="payreon-orbit-core"/>
          <div className="payreon-orbit-point"/>
        </div>
        <div className="payreon-login-message">
          <h2>Ljudi i isplate.<span>Na jednom mjestu.</span></h2>
          <p>Sistem za evidenciju isplata i upravljanje podacima o zaposlenima.</p>
        </div>
      </section>
      <div className="payreon-login-access">
        <div className="payreon-login-mobile"><LoginBrand/></div>
        {children}
      </div>
    </div>
  );
}
