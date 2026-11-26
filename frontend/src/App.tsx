import { Navigate, Route, Routes } from 'react-router-dom';
import { Dashboard } from './features/Dashboard';
import { Products } from './features/Products';
import { Suppliers } from './features/Suppliers';
import { Movements } from './features/Movements';
import { Forecast } from './features/Forecast';
export default function App() { return <Routes><Route path="/" element={<Dashboard />} /><Route path="/products" element={<Products />} /><Route path="/suppliers" element={<Suppliers />} /><Route path="/movements" element={<Movements />} /><Route path="/forecast" element={<Forecast />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes>; }
