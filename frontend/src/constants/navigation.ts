import {
  LayoutDashboard,
  Users,
  Wallet,
  Building2,
  Briefcase,
  Languages,
  Award,
  ChartNoAxesCombined,
  ShieldAlert,
  UserCog,
  CalendarDays,
} from "lucide-react"; 
export const adminNav = [
  { path: "/dashboard", title: "Pregled", Icon: LayoutDashboard },
  { path: "/radnici", title: "Radnici", Icon: Users },
  { path: "/isplate", title: "Isplate", Icon: Wallet },
  { path: "/odjeljenja", title: "Odjeljenja", Icon: Building2 },
  { path: "/radna-mjesta", title: "Radna mjesta", Icon: Briefcase },
  { path: "/jezici", title: "Jezici", Icon: Languages },
  { path: "/certifikati", title: "Certifikati", Icon: Award },
  { path: "/izvjestaji", title: "Izvještaji", Icon: ChartNoAxesCombined },
  { path: "/anomalije", title: "Anomalije", Icon: ShieldAlert },
  { path: "/korisnici", title: "Korisnici", Icon: UserCog },
  { path: "/log", title: "Dnevnik isplata", Icon: CalendarDays },
];
export const workerNav = [
  { path: "/karton", title: "Moj karton", Icon: Users },
  { path: "/isplate", title: "Moje isplate", Icon: Wallet },
  { path: "/certifikati", title: "Moji certifikati", Icon: Award },
];
