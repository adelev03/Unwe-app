export enum ViewState {
  HOME = 'HOME',
  BASIC_DATA = 'BASIC_DATA',
  GRADES = 'GRADES',
  GPA = 'GPA',
  MOODLE = 'MOODLE',
  PAYMENT = 'PAYMENT',
  NAVIGATION = 'NAVIGATION',
  CHAT = 'CHAT'
}

export interface StudentProfile {
  name: string;
  facultyNumber: string;
  faculty: string;
  specialty: string;
  course: number;
  educationForm: string;
  status: string;
  email: string;
}

export interface Grade {
  subject: string;
  semester: number;
  grade: number;
  credits: number;
  date: string;
}

export interface MapNode {
  id: string;
  label: string;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  type: 'room' | 'corridor' | 'entrance' | 'stairs';
}

export interface MapEdge {
  from: string;
  to: string;
  distance: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}