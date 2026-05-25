import { useState, useEffect } from 'react';

function AddPersonForm() {
  const [username, setUsername] = useState('');
  const [photos, setPhotos] = useState<File[]>([]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newPhotos = Array.from(e.target.files);
      setPhotos([...photos, ...newPhotos]);
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      alert('Введите имя пользователя');
      return;
    }
    if (photos.length === 0) {
      alert('Добавьте хотя бы одно фото');
      return;
    }

    const formData = new FormData();
    formData.append('username', username);
    photos.forEach(photo => formData.append('photos', photo));

    console.log('Отправка данных:', { username, photosCount: photos.length });
    alert(`Пользователь "${username}" добавлен с ${photos.length} фото`);
    // TODO: заменить на реальный API
    // fetch('/api/persons', { method: 'POST', body: formData });

    setUsername('');
    setPhotos([]);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
          Имя пользователя:
        </label>
        <input
          type="text"
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Введите имя"
          style={{ width: '100%', maxWidth: '300px' }}
          required
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
          Фотографии:
        </label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handlePhotoUpload}
          style={{ marginBottom: '10px' }}
        />
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
          {photos.map((photo, idx) => (
            <div key={idx} style={{ position: 'relative' }}>
              <img
                src={URL.createObjectURL(photo)}
                alt={`preview ${idx}`}
                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }}
              />
              <button
                type="button"
                onClick={() => removePhoto(idx)}
                style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  background: '#e74c3c',
                  borderRadius: '50%',
                  width: '24px',
                  height: '24px',
                  padding: 0,
                  fontSize: '12px',
                }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      <button type="submit">Добавить человека</button>
    </form>
  );
}

function RetrainQueue() {
  interface UnrecognizedPhoto {
    id: string;
    url: string;
    timestamp: string;
  }

  const [photos, setPhotos] = useState<UnrecognizedPhoto[]>([
    // Демо-данные
    { id: '1', url: 'https://picsum.photos/id/100/200/150', timestamp: '2024-01-15 14:30' },
    { id: '2', url: 'https://picsum.photos/id/20/200/150', timestamp: '2024-01-15 15:45' },
    { id: '3', url: 'https://picsum.photos/id/30/200/150', timestamp: '2024-01-16 09:20' },
  ]);
  const [selectedPerson, setSelectedPerson] = useState('');
  const [people, setPeople] = useState([
    { id: '1', name: 'Анна' },
    { id: '2', name: 'Иван' },
    { id: '3', name: 'Мария' },
  ]);

  // Загрузка реальных данных 
  // useEffect(() => {
  //   fetch('/api/unrecognized').then(res => res.json()).then(setPhotos);
  //   fetch('/api/persons').then(res => res.json()).then(setPeople);
  // }, []);

  const handleAssign = (photoId: string) => {
    if (!selectedPerson) {
      alert('Выберите человека из списка');
      return;
    }
    console.log(`Фото ${photoId} привязано к ${selectedPerson}`);
    alert(`Фото отправлено для обучения пользователя`);
    setPhotos(photos.filter(p => p.id !== photoId));
    // TODO: fetch(`/api/assign/${photoId}`, { method: 'POST', body: JSON.stringify({ personId: selectedPerson }) });
  };

  const handleDelete = (photoId: string) => {
    console.log(`Удалено фото ${photoId}`);
    setPhotos(photos.filter(p => p.id !== photoId));
    // TODO: fetch(`/api/unrecognized/${photoId}`, { method: 'DELETE' });
  };

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
          Выберите человека для привязки фото:
        </label>
        <select
          value={selectedPerson}
          onChange={e => setSelectedPerson(e.target.value)}
          style={{ width: '100%', maxWidth: '300px' }}
        >
          <option value="">-- Выберите --</option>
          {people.map(p => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {photos.map(photo => (
          <div
            key={photo.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '10px',
              width: '220px',
              background: 'white',
            }}
          >
            <img
              src={photo.url}
              alt="Unrecognized"
              style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px' }}
            />
            <p style={{ fontSize: '12px', color: '#666', margin: '8px 0' }}>
              {photo.timestamp}
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => handleAssign(photo.id)} style={{ flex: 1, background: '#27ae60' }}>
                Отправить
              </button>
              <button onClick={() => handleDelete(photo.id)} style={{ flex: 1, background: '#e74c3c' }}>
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
      {photos.length === 0 && (
        <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>
          Нет нераспознанных фото для дообучения
        </p>
      )}
    </div>
  );
}

// Главный компонент страницы обучения
export function Training() {
  const [activeTab, setActiveTab] = useState<'add' | 'retrain'>('add');

  return (
    <div>
      <h1 className="page-title">Обучение системы</h1>

      <div className="tabs">
        <button
          className={activeTab === 'add' ? 'active' : ''}
          onClick={() => setActiveTab('add')}
        >
          Добавить человека
        </button>
        <button
          className={activeTab === 'retrain' ? 'active' : ''}
          onClick={() => setActiveTab('retrain')}
        >
          Дообучить
        </button>
      </div>

      <div className="card">
        {activeTab === 'add' && <AddPersonForm />}
        {activeTab === 'retrain' && <RetrainQueue />}
      </div>
    </div>
  );
}