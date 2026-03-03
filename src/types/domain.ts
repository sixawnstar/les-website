export interface FAQItem {
  question: string;
  answer: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  content: string;
  level: "入门" | "进阶" | "提升";
  duration: string;
  priceFrom: number;
  priceTo?: number;
  tags: string[];
  suitableFor: string[];
  serviceArea: string[];
  thumbnail: string;
  faqs: FAQItem[];
}

export interface CoachReview {
  id: string;
  userName: string;
  content: string;
  rating: number;
}

export interface Coach {
  id: string;
  slug: string;
  name: string;
  avatar: string;
  bio: string;
  years: number;
  specialties: string[];
  serviceCities: string[];
  certificates: string[];
  courseIds: string[];
  rating: number;
  reviews: CoachReview[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  tags: string[];
  publishedAt: string;
  updatedAt?: string;
}

export interface BookingRequestPayload {
  name: string;
  phone: string;
  wechat?: string;
  preferredCourse?: string;
  preferredCoach?: string;
  city: string;
  address?: string;
  timeSlot?: string;
  extraNotes?: string;
  source?: string;
}

