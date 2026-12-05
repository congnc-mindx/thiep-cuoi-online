import { StrictMode, Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { asset } from './lib/util';
import './styles/global.css';

// Vân giấy nền (ảnh PNG nhỏ trong public/, đặt qua biến CSS để đúng đường dẫn khi đăng GitHub Pages).
document.documentElement.style.setProperty('--noise', `url(${asset('assets/paper-noise.png')})`);

// Trang quản trị cho cô dâu chú rể: mở …/#/admin (chỉ tải khi cần).
const Admin = lazy(() => import('./admin/Admin'));

function Root() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const on = () => setHash(location.hash);
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  if (hash.startsWith('#/admin')) {
    return <Suspense fallback={<p className="admin-loading">Đang tải…</p>}><Admin /></Suspense>;
  }
  return <App />;
}

createRoot(document.getElementById('root')).render(<StrictMode><Root /></StrictMode>);
