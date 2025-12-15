import { StudentProfile, Grade, MapNode, MapEdge } from './types';

export const MOCK_STUDENT: StudentProfile = {
  name: "Иван Петров Димитров",
  facultyNumber: "21115042",
  faculty: "Финансово-счетоводен факултет",
  specialty: "Финанси",
  course: 3,
  educationForm: "Редовно",
  status: "Действащ",
  email: "i.dimitrov21@unwe.bg"
};

export const MOCK_GRADES: Grade[] = [
  { subject: "Микроикономика", semester: 1, grade: 5, credits: 6, date: "2022-01-15" },
  { subject: "Основи на правото", semester: 1, grade: 6, credits: 5, date: "2022-01-20" },
  { subject: "Висша математика", semester: 1, grade: 4, credits: 6, date: "2022-01-25" },
  { subject: "Макроикономика", semester: 2, grade: 5, credits: 6, date: "2022-06-10" },
  { subject: "Статистика", semester: 2, grade: 6, credits: 6, date: "2022-06-15" },
  { subject: "Финанси на фирмата", semester: 3, grade: 5, credits: 7, date: "2023-01-12" },
  { subject: "Счетоводство", semester: 3, grade: 6, credits: 7, date: "2023-01-18" },
  { subject: "Банково дело", semester: 4, grade: 5, credits: 6, date: "2023-06-20" },
];

// Simplified Graph for Indoor Navigation
export const MAP_NODES: MapNode[] = [
  { id: 'main_entrance', label: 'Главен Вход', x: 50, y: 95, type: 'entrance' },
  { id: 'lobby', label: 'Фоайе', x: 50, y: 80, type: 'corridor' },
  { id: 'info', label: 'Информация', x: 65, y: 80, type: 'room' },
  { id: 'corridor_a', label: 'Коридор А', x: 20, y: 80, type: 'corridor' },
  { id: 'aula_maxima', label: 'Аула Максима', x: 20, y: 60, type: 'room' },
  { id: 'library', label: 'Библиотека', x: 80, y: 60, type: 'room' },
  { id: 'corridor_b', label: 'Коридор Б', x: 50, y: 60, type: 'corridor' },
  { id: 'stairs_main', label: 'Централни Стълби', x: 50, y: 50, type: 'stairs' },
  { id: 'cafe', label: 'Стол', x: 80, y: 40, type: 'room' },
  { id: 'room_2005', label: 'Зала 2005', x: 30, y: 30, type: 'room' },
  { id: 'room_2006', label: 'Зала 2006', x: 70, y: 30, type: 'room' },
];

export const MAP_EDGES: MapEdge[] = [
  { from: 'main_entrance', to: 'lobby', distance: 10 },
  { from: 'lobby', to: 'info', distance: 5 },
  { from: 'lobby', to: 'corridor_a', distance: 15 },
  { from: 'corridor_a', to: 'aula_maxima', distance: 10 },
  { from: 'lobby', to: 'corridor_b', distance: 10 },
  { from: 'corridor_b', to: 'library', distance: 15 },
  { from: 'corridor_b', to: 'stairs_main', distance: 5 },
  { from: 'stairs_main', to: 'room_2005', distance: 20 },
  { from: 'stairs_main', to: 'room_2006', distance: 20 },
  { from: 'stairs_main', to: 'cafe', distance: 15 },
  { from: 'library', to: 'cafe', distance: 10 },
];