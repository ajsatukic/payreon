import { ShieldCheck, UserRound } from "lucide-react";
import type { User } from "../../../types/models";
import { accountStatus } from "../utils/accounts";

export function AccountRole({ user }: { user: User }) {
  const admin = user.uloga === "ADMIN";
  return <span className={"account-role " + (admin ? "admin" : "worker")}>
    {admin ? <ShieldCheck size={14}/> : <UserRound size={14}/>}
    {admin ? "Administrator" : "Radnik"}
  </span>;
}

export function AccountStatus({ user }: { user: User }) {
  const status = accountStatus(user);
  return <span className={"account-state " + status}><i/>
    {status === "active" ? "Aktivan" : status === "inactive" ? "Neaktivan" : "Nepoznato"}
  </span>;
}
