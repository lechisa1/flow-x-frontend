import { Clock, Users, Briefcase, Timer } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

export interface StatItem {
  label: string;
  val: string;
  change: string;
  isUp: boolean;
  Icon: LucideIcon;
  bg: string;
  footer: string;
}

export const STATS_DATA: StatItem[] = [
  {
    label: "Pending Reply",
    val: "3",
    change: "2%",
    isUp: true,
    Icon: Clock,
    bg: "bg-[#FF5C5C]",
    footer: "Require your action"
  },
  {
    label: "Team Members",
    val: "8",
    change: "25%",
    isUp: true,
    Icon: Users,
    bg: "bg-[#143481]",
    footer: "Require your action"
  },
  {
    label: "Open Positions",
    val: "12",
    change: "12%",
    isUp: true,
    Icon: Briefcase,
    bg: "bg-[#143481]",
    footer: "Require your action"
  },
  {
    label: "Avg. Response Time",
    val: "2.5h",
    change: "8.9%",
    isUp: false,
    Icon: Timer,
    bg: "bg-[#143481]",
    footer: "Requires immediate Reply"
  }
];