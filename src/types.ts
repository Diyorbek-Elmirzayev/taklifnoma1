export interface GuestWish {
  id: string;
  name: string;
  relation: string; // Masalan: Do'st, Qarindosh, Hamkasb
  message: string;
  timestamp: string;
  attendance: 'yes' | 'no' | 'maybe';
}

export interface RSVPResponse {
  name: string;
  attendance: 'yes' | 'no' | 'married_with_spouse';
  guestsCount: number;
  dietaryNotes?: string;
  phone?: string;
}

export interface EventTimelineItem {
  time: string;
  title: string;
  desc: string;
  icon: string;
}
