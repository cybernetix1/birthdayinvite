export interface InviteData {
  name: string;
  age?: string;
  inviterName?: string;
  when?: string;
  where?: string;
  rsvpBy?: string;
  theme?: string;
  // Styles
  primaryColor?: string;
  accentColor?: string;
  // Positions (offsets)
  nameY?: number;
  inviterY?: number;
  detailsY?: number;
}
