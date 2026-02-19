import { useEffect } from 'react';
import { HashRouter, Routes, Route, NavLink, Navigate, useLocation } from 'react-router-dom';
import { PokemonProvider, useTeam } from './context/PokemonContext';
import { PokemonIndexPage } from './pages/PokemonIndexPage';
import { MyTeamPage } from './pages/MyTeamPage';
import './App.css';

const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
};

const ToastNotification = () => {
    const { toastMessage } = useTeam();
    if (!toastMessage) return null;
    return <div className="toast slide-up">{toastMessage}</div>;
};

const NavBar = () => {
    const { team } = useTeam();
    return (
        <nav className="glass-nav">
            <div className="nav-brand">
                <span className="logo-icon">🔴</span> PokéPro
            </div>
            <div className="nav-links">
                <NavLink to="/index" className={({ isActive }) => isActive ? 'active' : ''}>
                    📚 Pokédex
                </NavLink>
                <NavLink to="/mon-equipe" className={({ isActive }) => isActive ? 'active' : ''}>
                    🎒 Équipe <span className="badge">{team.length}/6</span>
                </NavLink>
            </div>
        </nav>
    );
};

function App() {
    return (
        <PokemonProvider>
            <HashRouter>
                <ScrollToTop />
                <div className="app-layout">
                    <NavBar />
                    <main className="main-content">
                        <Routes>
                            <Route path="/" element={<Navigate to="/index" replace />} />
                            <Route path="/index" element={<PokemonIndexPage />} />
                            <Route path="/mon-equipe" element={<MyTeamPage />} />
                        </Routes>
                    </main>
                    <ToastNotification />
                </div>
            </HashRouter>
        </PokemonProvider>
    );
}

export default App;