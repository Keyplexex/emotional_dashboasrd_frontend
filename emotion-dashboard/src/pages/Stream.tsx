import { useEffect, useRef, useState } from 'react';

export function Stream() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameras, setCameras] = useState<MediaDeviceInfo[]>([]);
  const [selectedCamera, setSelectedCamera] = useState<string>('');
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  useEffect(() => {
    async function getCameras() {
      try {
        const tempStream = await navigator.mediaDevices.getUserMedia({ video: true });
        tempStream.getTracks().forEach(track => track.stop());

        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = devices.filter(d => d.kind === 'videoinput');
        setCameras(videoDevices);

        if (videoDevices.length > 0) {
          setSelectedCamera(videoDevices[0].deviceId);
        }
      } catch (err) {
        console.error('Ошибка доступа к камере:', err);
        alert('Не удалось получить доступ к камере. Разрешите доступ в браузере.');
      }
    }
    getCameras();
  }, []);

  useEffect(() => {
    if (!selectedCamera) return;

    async function startStream() {
      try {
        if (stream) {
          stream.getTracks().forEach(track => track.stop());
        }

        const newStream = await navigator.mediaDevices.getUserMedia({
          video: { deviceId: { exact: selectedCamera } },
        });

        setStream(newStream);
        if (videoRef.current) {
          videoRef.current.srcObject = newStream;
        }
        setIsStreaming(true);
      } catch (err) {
        console.error('Ошибка запуска камеры:', err);
        setIsStreaming(false);
      }
    }

    startStream();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [selectedCamera]);

  const stopStream = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      setIsStreaming(false);
    }
  };

  return (
    <div>
      <h1 className="page-title">Видеотрансляция</h1>

      <div className="card">
        <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <label style={{ fontWeight: '500' }}>Выберите камеру:</label>
          <select
            value={selectedCamera}
            onChange={e => setSelectedCamera(e.target.value)}
            style={{ flex: 1, maxWidth: '300px' }}
          >
            {cameras.map(camera => (
              <option key={camera.deviceId} value={camera.deviceId}>
                {camera.label || `Камера ${camera.deviceId.slice(0, 8)}`}
              </option>
            ))}
          </select>
          {isStreaming && (
            <button onClick={stopStream} style={{ background: '#e74c3c' }}>
              Остановить
            </button>
          )}
        </div>

        <div
          style={{
            background: '#000',
            borderRadius: '8px',
            overflow: 'hidden',
            minHeight: '400px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{
              width: '100%',
              maxHeight: '500px',
              objectFit: 'contain',
            }}
          />
          {!isStreaming && (
            <p style={{ color: '#fff', position: 'absolute' }}>Выберите камеру для начала трансляции</p>
          )}
        </div>
      </div>
    </div>
  );
}