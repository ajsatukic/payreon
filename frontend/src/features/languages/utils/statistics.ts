import type { Catalog, Certificate } from "../../../types/models";

export function languageStats(language: Catalog, certificates: Certificate[]) {
  const members = certificates.filter((c) => c.jezik_id === language.id);
  return {
    language,
    members,
    speaking: members.filter((c) => Boolean(c.govori)).length,
    writing: members.filter((c) => Boolean(c.pise)).length,
    reading: members.filter((c) => Boolean(c.cita)).length,
    allSkills: members.filter((c) => Boolean(c.govori && c.pise && c.cita)).length,
  };
}
export type LanguageStats = ReturnType<typeof languageStats>;

const flags: Record<string, string> = {
  engleski: "gb", english: "gb", njemacki: "de", nemacki: "de", german: "de",
  francuski: "fr", french: "fr", italijanski: "it", talijanski: "it", italian: "it",
  spanski: "es", spanjolski: "es", spanish: "es",
  bosanski: "ba", bosnian: "ba", hrvatski: "hr", croatian: "hr",
  srpski: "rs", serbian: "rs", ruski: "ru", russian: "ru",
  turski: "tr", turkish: "tr", portugalski: "pt", portuguese: "pt",
  nizozemski: "nl", holandski: "nl", dutch: "nl",
  svedski: "se", swedish: "se", norveski: "no", norwegian: "no",
  danski: "dk", danish: "dk", finski: "fi", finnish: "fi",
  poljski: "pl", polish: "pl", ceski: "cz", czech: "cz", slovacki: "sk", slovak: "sk",
  slovenski: "si", slovenacki: "si", slovenian: "si", makedonski: "mk", macedonian: "mk",
  albanski: "al", albanian: "al", grcki: "gr", greek: "gr",
  ukrajinski: "ua", ukrainian: "ua", madarski: "hu", magyar: "hu", hungarian: "hu",
  rumunski: "ro", romanian: "ro", bugarski: "bg", bulgarian: "bg",
  kineski: "cn", mandarinski: "cn", chinese: "cn",
  japanski: "jp", japanese: "jp", korejski: "kr", korean: "kr",
  hindi: "in", indonezijski: "id", indonesian: "id", hebrejski: "il", hebrew: "il",
};

export function languageFlag(name: string) {
  const key = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d").trim().replace(/ jezik$/, "");
  return Object.hasOwn(flags, key) ? flags[key] : null;
}
