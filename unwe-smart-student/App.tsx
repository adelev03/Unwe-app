import React, { useState } from 'react';
import { 
  User, 
  GraduationCap, 
  TrendingUp, 
  Mail, 
  CreditCard, 
  ChevronLeft, 
  Home, 
  Map, 
  BookOpen 
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { ViewState } from './types';
import { MOCK_STUDENT, MOCK_GRADES } from './constants';
import { IndoorMap } from './components/IndoorMap';
import { GeminiChat } from './components/GeminiChat';

const Header = ({ goHome }: { goHome: () => void }) => (
  <header className="bg-unwe text-white sticky top-0 z-40 shadow-md">
    <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3 cursor-pointer" onClick={goHome}>
         {/* Simplified Logo representation */}
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border-2 border-unwe-light">
           <span className="text-unwe font-bold text-xs">УНСС</span>
        </div>
        <div>
          <h1 className="text-2xl font-bold leading-none">УНСС</h1>
          <p className="text-xs text-gray-200 opacity-90 italic mt-0.5">Духът прави силата</p>
        </div>
      </div>
    </div>
  </header>
);

const MenuButton = ({ 
  label, 
  onClick, 
  icon: Icon 
}: { 
  label: string; 
  onClick: () => void; 
  icon: React.ElementType;
}) => (
  <button 
    onClick={onClick}
    className="w-full bg-white text-unwe text-lg font-semibold py-5 px-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-unwe active:bg-gray-50 transition-all duration-200 flex items-center justify-center gap-3"
  >
    <Icon className="w-6 h-6" strokeWidth={2.5} />
    {label}
  </button>
);

const BackButton = ({ onClick }: { onClick: () => void }) => (
  <button 
    onClick={onClick} 
    className="mb-4 flex items-center text-unwe font-medium hover:underline"
  >
    <ChevronLeft className="w-5 h-5 mr-1" />
    Назад към менюто
  </button>
);

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);

  const renderContent = () => {
    switch (view) {
      case ViewState.BASIC_DATA:
        return (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 animate-fade-in">
            <h2 className="text-2xl font-bold text-unwe mb-6 flex items-center gap-2">
              <User /> Основни данни
            </h2>
            <div className="space-y-4">
              <ProfileField label="Име" value={MOCK_STUDENT.name} />
              <ProfileField label="Факултетен номер" value={MOCK_STUDENT.facultyNumber} />
              <ProfileField label="Факултет" value={MOCK_STUDENT.faculty} />
              <ProfileField label="Специалност" value={MOCK_STUDENT.specialty} />
              <ProfileField label="Курс" value={MOCK_STUDENT.course.toString()} />
              <ProfileField label="Форма на обучение" value={MOCK_STUDENT.educationForm} />
              <ProfileField label="Статус" value={MOCK_STUDENT.status} highlight />
            </div>
          </div>
        );

      case ViewState.GRADES:
        return (
          <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 border border-gray-100 animate-fade-in">
             <h2 className="text-2xl font-bold text-unwe mb-6 flex items-center gap-2">
              <GraduationCap /> Оценки
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-600">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                  <tr>
                    <th scope="col" className="px-4 py-3 rounded-l-lg">Дисциплина</th>
                    <th scope="col" className="px-4 py-3">Семестър</th>
                    <th scope="col" className="px-4 py-3">Кредити</th>
                    <th scope="col" className="px-4 py-3 rounded-r-lg text-right">Оценка</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_GRADES.map((g, idx) => (
                    <tr key={idx} className="bg-white border-b hover:bg-gray-50">
                      <td className="px-4 py-4 font-medium text-gray-900">{g.subject}</td>
                      <td className="px-4 py-4 text-center">{g.semester}</td>
                      <td className="px-4 py-4 text-center">{g.credits}</td>
                      <td className="px-4 py-4 text-right">
                        <span className={`px-2 py-1 rounded font-bold ${g.grade >= 5 ? 'text-green-600 bg-green-50' : g.grade >= 3 ? 'text-yellow-600 bg-yellow-50' : 'text-red-600 bg-red-50'}`}>
                           {g.grade === 6 ? 'Отличен (6)' : g.grade === 5 ? 'Мн. Добър (5)' : g.grade === 4 ? 'Добър (4)' : 'Среден (3)'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case ViewState.GPA:
        const avgGrade = (MOCK_GRADES.reduce((acc, curr) => acc + curr.grade, 0) / MOCK_GRADES.length).toFixed(2);
        const data = MOCK_GRADES.map(g => ({ name: g.subject.substring(0, 10) + '...', grade: g.grade }));

        return (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 animate-fade-in">
             <h2 className="text-2xl font-bold text-unwe mb-6 flex items-center gap-2">
              <TrendingUp /> Среден успех
            </h2>
            <div className="text-center mb-8">
              <span className="text-gray-500 text-lg">Общ успех</span>
              <div className="text-5xl font-bold text-unwe mt-2">{avgGrade}</div>
            </div>
            
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" tick={{fontSize: 10}} interval={0} />
                  <YAxis domain={[2, 6]} ticks={[2,3,4,5,6]} />
                  <Tooltip 
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <ReferenceLine y={4} stroke="orange" strokeDasharray="3 3" />
                  <Bar dataKey="grade" fill="#7a1420" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-center text-xs text-gray-400 mt-4">Визуализация на последните оценки</p>
          </div>
        );

      case ViewState.NAVIGATION:
        return (
          <div className="h-[calc(100vh-160px)] animate-fade-in">
             <h2 className="text-2xl font-bold text-unwe mb-6 flex items-center gap-2">
              <Map /> Навигация
            </h2>
            <IndoorMap />
          </div>
        );

      case ViewState.MOODLE:
         return (
           <div className="bg-white rounded-xl shadow-sm p-8 border border-gray-100 text-center animate-fade-in">
              <BookOpen className="w-16 h-16 text-unwe mx-auto mb-4" />
              <h2 className="text-xl font-bold text-gray-900 mb-2">Moodle & Поща</h2>
              <p className="text-gray-600 mb-6">Достъп до учебни материали и университетска поща.</p>
              <div className="flex flex-col gap-3 max-w-xs mx-auto">
                <a href="#" className="bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition">Вход в Moodle</a>
                <a href="#" className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">Вход в Поща (Office 365)</a>
              </div>
           </div>
         );

      case ViewState.PAYMENT:
        return (
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 animate-fade-in">
             <h2 className="text-2xl font-bold text-unwe mb-6 flex items-center gap-2">
              <CreditCard /> Онлайн плащане
            </h2>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Семестриална такса (Зимен 2024)</span>
                <span className="font-bold text-red-600">Невнесена</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">460.00 лв.</div>
            </div>
            
            <h3 className="font-bold text-gray-800 mb-3">Изберете начин на плащане</h3>
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button className="border border-gray-300 p-3 rounded-lg hover:border-unwe hover:bg-red-50 transition text-sm">Карта (Borica)</button>
              <button className="border border-gray-300 p-3 rounded-lg hover:border-unwe hover:bg-red-50 transition text-sm">ePay.bg</button>
            </div>
            <button className="w-full bg-unwe text-white py-3 rounded-lg font-bold hover:bg-unwe-dark transition">Плати задължения</button>
          </div>
        )

      default:
        // Home View (Menu)
        return (
          <div className="flex flex-col gap-4 animate-fade-in">
            <h2 className="text-3xl font-bold text-center text-gray-900 my-4">Начало</h2>
            <div className="space-y-4">
              <MenuButton label="Основни данни" onClick={() => setView(ViewState.BASIC_DATA)} icon={User} />
              <MenuButton label="Оценки" onClick={() => setView(ViewState.GRADES)} icon={GraduationCap} />
              <MenuButton label="Среден успех" onClick={() => setView(ViewState.GPA)} icon={TrendingUp} />
              <MenuButton label="Moodle и университетска поща" onClick={() => setView(ViewState.MOODLE)} icon={Mail} />
              <MenuButton label="Навигация в университета" onClick={() => setView(ViewState.NAVIGATION)} icon={Map} />
              <MenuButton label="Онлайн плащане" onClick={() => setView(ViewState.PAYMENT)} icon={CreditCard} />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header goHome={() => setView(ViewState.HOME)} />
      
      <main className="max-w-md mx-auto px-4 py-6">
        {view !== ViewState.HOME && (
          <BackButton onClick={() => setView(ViewState.HOME)} />
        )}
        {renderContent()}
      </main>

      <GeminiChat />
    </div>
  );
};

const ProfileField = ({ label, value, highlight }: { label: string, value: string, highlight?: boolean }) => (
  <div className="border-b border-gray-100 pb-2 last:border-0">
    <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">{label}</div>
    <div className={`font-medium text-lg ${highlight ? 'text-green-600 font-bold' : 'text-gray-800'}`}>{value}</div>
  </div>
);

export default App;