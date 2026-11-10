import { ServiceIcon } from "@/components/service-icon";

// Match the approved expertise labels to the existing TOD line-icon family.
const expertiseIcons: Record<string, string> = {
  "Executive coaching": "2-2",
  "Team and group coaching": "2-8",
  "Board dynamics and governance": "1-1",
  "Organisational change": "1-7",
  "Family-business succession": "1-5",
  "Leadership transformation": "2-5",
  "Leadership development": "2-3",
  "Organisational development": "2-1",
  "Team coaching and alignment": "2-8",
  "Professional mentoring": "2-6",
  "Assessment design and verification": "3-7",
  "Learning design and facilitation": "2-4",
  "Leadership facilitation": "3-1",
  "Mentor coaching": "2-6",
  "Change and transformation": "1-7",
  "Executive and team coaching": "2-8",
  "Organisational transformation": "1-7",
  "Change management": "3-3",
  "Entrepreneurship and business strategy": "3-6",
  "Family business": "1-5",
  "Strategic decision-making": "3-6",
  "Leadership transitions and succession": "3-3",
  "Family business leadership": "1-5",
  "Organizational change": "1-7",
  "Stakeholder relationships and conflict": "3-2",
  "Organizational culture and transformation": "2-5",
  "Relational Ecology and organizational relationships": "3-2",
  "Leadership and organizational dynamics": "2-1",
  "Executive coaching and mentoring": "2-6",
  "Systemic and psychodynamic perspectives": "1-2",
  "Practitioner supervision and development": "3-7",
};

export function ExpertiseIcon({ expertise }: { expertise: string }) {
  return <ServiceIcon id={expertiseIcons[expertise] ?? "3-9"} />;
}
