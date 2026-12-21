import { Globe2 } from "lucide-react";
import { languageFlag } from "../utils/statistics";
import "../../../styles/language-flag.css";

export function LanguageFlag({ name }: { name: string }) {
  const flag = languageFlag(name);
  return (
    <span className="language-flag" aria-hidden="true">
      {flag ? (
        <img src={import.meta.env.BASE_URL + "language-flags/" + flag + ".png"} alt="" />
      ) : <Globe2 size={24} />}
    </span>
  );
}
