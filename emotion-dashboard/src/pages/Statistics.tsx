import { Pie, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
} from 'chart.js';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title
);

export function Statistics() {
  // Данные для круговой диаграммы (распределение эмоций)
  const emotionsPieData = {
    labels: ['Весёлый', 'Грустный', 'Злой', 'Нейтральный', 'Удивлённый'],
    datasets: [
      {
        data: [35, 25, 15, 15, 10],
        backgroundColor: ['#4CAF50', '#2196F3', '#F44336', '#9E9E9E', '#FF9800'],
        borderWidth: 0,
      },
    ],
  };

  // Данные для графика изменений по датам (несколько кривых)
  const timelineData = {
    labels: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    datasets: [
      {
        label: 'Весёлый',
        data: [30, 35, 32, 38, 40, 42, 38],
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        tension: 0.3,
        fill: true,
      },
      {
        label: 'Грустный',
        data: [25, 22, 28, 24, 20, 18, 22],
        borderColor: '#2196F3',
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        tension: 0.3,
        fill: true,
      },
      {
        label: 'Злой',
        data: [15, 18, 12, 14, 10, 8, 12],
        borderColor: '#F44336',
        backgroundColor: 'rgba(244, 67, 54, 0.1)',
        tension: 0.3,
        fill: true,
      },
      {
        label: 'Нейтральный',
        data: [20, 18, 22, 19, 21, 23, 20],
        borderColor: '#9E9E9E',
        backgroundColor: 'rgba(158, 158, 158, 0.1)',
        tension: 0.3,
        fill: true,
      },
    ],
  };

  // Данные таблицы процентов по каждому человеку
  const personStats = [
    { name: 'Анна', happy: 42, sad: 18, angry: 12, neutral: 28 },
    { name: 'Иван', happy: 28, sad: 35, angry: 20, neutral: 17 },
    { name: 'Мария', happy: 55, sad: 10, angry: 5, neutral: 30 },
    { name: 'Петр', happy: 20, sad: 25, angry: 30, neutral: 25 },
    { name: 'Елена', happy: 48, sad: 15, angry: 8, neutral: 29 },
  ];

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' as const },
      title: { display: true, text: 'Распределение эмоций (%)' },
    },
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' as const },
      title: { display: true, text: 'Динамика эмоций по дням' },
    },
    scales: {
      y: { title: { display: true, text: 'Процент (%)' }, min: 0, max: 100 },
      x: { title: { display: true, text: 'День недели' } },
    },
  };

  return (
    <div>
      <h1 className="page-title">Статистика эмоций</h1>

      {/* Диаграмма с распределением эмоций */}
      <div className="card">
        <h3>Распределение эмоций в процентах</h3>
        <div style={{ height: '350px' }}>
          <Pie data={emotionsPieData} options={pieOptions} />
        </div>
      </div>

      {/* График изменения эмоций по датам */}
      <div className="card">
        <h3>Изменение эмоций по дням</h3>
        <div style={{ height: '400px' }}>
          <Line data={timelineData} options={lineOptions} />
        </div>
      </div>

      {/* Таблица процентов по каждому человеку */}
      <div className="card">
        <h3>Процент эмоций по каждому человеку</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f0f0f0', borderBottom: '2px solid #ddd' }}>
              <th style={{ padding: '12px', textAlign: 'left' }}>Имя</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Весёлый</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Грустный</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Злой</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Нейтральный</th>
            </tr>
          </thead>
          <tbody>
            {personStats.map((person, idx) => (
              <tr
                key={person.name}
                style={{ borderBottom: '1px solid #eee', background: idx % 2 === 0 ? '#fafafa' : 'white' }}
              >
                <td style={{ padding: '10px', fontWeight: '500' }}>{person.name}</td>
                <td style={{ padding: '10px', textAlign: 'center', color: '#4CAF50' }}>{person.happy}%</td>
                <td style={{ padding: '10px', textAlign: 'center', color: '#2196F3' }}>{person.sad}%</td>
                <td style={{ padding: '10px', textAlign: 'center', color: '#F44336' }}>{person.angry}%</td>
                <td style={{ padding: '10px', textAlign: 'center', color: '#9E9E9E' }}>{person.neutral}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}