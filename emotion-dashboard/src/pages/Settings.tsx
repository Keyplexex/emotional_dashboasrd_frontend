import { useState, useEffect } from 'react';

interface VideoSource {
  id: string;
  name: string;
  url: string;
  type: 'camera' | 'rtsp' | 'file';
}

export function Settings() {
  const [sources, setSources] = useState<VideoSource[]>([
    { id: '1', name: 'Входная камера', url: 'camera-1', type: 'camera' },
    { id: '2', name: 'Уличная камера', url: 'rtsp://192.168.1.100/stream', type: 'rtsp' },
    { id: '3', name: 'Тестовое видео', url: '/test-video.mp4', type: 'file' },
  ]);
  const [newSource, setNewSource] = useState({
    name: '',
    url: '',
    type: 'camera' as const,
  });

  // Загрузка реальных данных
  // useEffect(() => {
  //   fetch('/api/video-sources').then(res => res.json()).then(setSources);
  // }, []);

  const addSource = () => {
    if (!newSource.name.trim() || !newSource.url.trim()) {
      alert('Заполните все поля');
      return;
    }

    const source: VideoSource = {
      id: Date.now().toString(),
      name: newSource.name,
      url: newSource.url,
      type: newSource.type,
    };

    console.log('Добавлен источник:', source);
    setSources([...sources, source]);
    setNewSource({ name: '', url: '', type: 'camera' });
    alert('Источник добавлен');
    // TODO: fetch('/api/video-sources', { method: 'POST', body: JSON.stringify(source) });
  };

  const deleteSource = (id: string) => {
    console.log('Удален источник:', id);
    setSources(sources.filter(s => s.id !== id));
    alert('Источник удален');
    // TODO: fetch(`/api/video-sources/${id}`, { method: 'DELETE' });
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'camera': return 'Локальная камера';
      case 'rtsp': return 'RTSP поток';
      case 'file': return 'Видеофайл';
      default: return type;
    }
  };

  return (
    <div>
      <h1 className="page-title">Настройки</h1>

      <div className="card">
        <h3>Источники видео</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '24px' }}>
          <thead>
            <tr style={{ background: '#f0f0f0', borderBottom: '2px solid #ddd' }}>
              <th style={{ padding: '12px', textAlign: 'left' }}>Название</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Тип</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>URL / ID</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Действие</th>
            </tr>
          </thead>
          <tbody>
            {sources.map(source => (
              <tr key={source.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{source.name}</td>
                <td style={{ padding: '10px' }}>{getTypeLabel(source.type)}</td>
                <td style={{ padding: '10px', fontFamily: 'monospace', fontSize: '12px' }}>
                  {source.url}
                </td>
                <td style={{ padding: '10px', textAlign: 'center' }}>
                  <button
                    onClick={() => deleteSource(source.id)}
                    style={{ background: '#e74c3c', padding: '4px 12px' }}
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 style={{ marginTop: '24px' }}>Добавить новый источник</h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '16px' }}>
          <input
            type="text"
            placeholder="Название"
            value={newSource.name}
            onChange={e => setNewSource({ ...newSource, name: e.target.value })}
            style={{ flex: 1, minWidth: '150px' }}
          />
          <input
            type="text"
            placeholder="URL / Camera ID / Путь к файлу"
            value={newSource.url}
            onChange={e => setNewSource({ ...newSource, url: e.target.value })}
            style={{ flex: 2, minWidth: '200px' }}
          />
          <select
            value={newSource.type}
            onChange={e => setNewSource({ ...newSource, type: e.target.value as any })}
            style={{ minWidth: '150px' }}
          >
            <option value="camera">Локальная камера</option>
            <option value="rtsp">RTSP поток</option>
            <option value="file">Видеофайл</option>
          </select>
          <button onClick={addSource} style={{ background: '#27ae60' }}>
            Добавить
          </button>
        </div>
      </div>
    </div>
  );
}