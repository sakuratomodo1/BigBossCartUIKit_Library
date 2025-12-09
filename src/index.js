// src/index.js

// 1. Import file CSS chính (nơi chứa Tailwind directives)
// Để khi build, Vite sẽ tự động gom CSS vào file style đầu ra
import './index.css';

export { default as Button } from './components/Button';
export { default as Card } from './components/Card';
export { default as Modal } from './components/Modal';
export { default as Input } from './components/Input';
export { default as Cart } from './components/Cart';

// App.jsx thường không export vì nó là demo, chỉ export các thành phần tái sử dụng