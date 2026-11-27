export interface SlideData {
  id: number;
  slideNumber: string; // e.g. "01"
  shortTitle: string;
  title: string;
  subtitle?: string;
  leadProse?: string;
  supportingProse?: string;
  speakerNotes: string;
  suggestedTimingSeconds: [number, number]; // [startSec, endSec] within 5 minutes (300s)
  suggestedDuration: string;
}

export interface ApplicationItem {
  id: string;
  title: string;
  domain: string;
  description: string;
  mechanism: string;
  iconName: string;
  color: string;
  orbitAngle: number;
  orbitRadius: number;
}
