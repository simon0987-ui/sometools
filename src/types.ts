export interface SimulatedUser {
  uid: string;
  username: string;
  avatar: string;
  bio: string;
  interests: string[];
  matchingScore: number;
  currentVibe: string;
  lastActive: string;
  greetMessage: string;
}

export interface RoutePOI {
  id: string;
  name: string;
  category: string;
  address: string;
  description: string;
  reason: string;
  vibeTags: string[];
  bestPhotoSpot: string;
  photoAngle: string;
  photoTips: string;
  copywriteKeywords: string[];
  lat: number;
  lng: number;
  simulatedUsers: SimulatedUser[];
}

export interface Route {
  routeName: string;
  theme: string;
  totalDistance: string;
  duration: string;
  bestTime: string;
  recommendationReason: string;
  atmosphereTags: string[];
  pois: RoutePOI[];
}

export interface ChatMessage {
  id: string;
  senderId: string; // "user" or simulatedUser.uid
  senderName: string;
  avatar: string;
  text: string;
  timestamp: Date;
}

export interface UserMoment {
  id: string;
  username: string;
  avatar: string;
  routeName: string;
  poiName?: string;
  mood: string;
  content: string;
  image?: string;
  likes: number;
  commentsCount: number;
  time: string;
  hasLiked?: boolean;
}
