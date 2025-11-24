export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  location: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}