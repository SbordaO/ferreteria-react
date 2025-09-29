
import React from 'react';
import './Dashbar.css';

const Dashbar = ({ isOpen, onClose }) => {
    return (
        <div className={`dashbar-overlay ${isOpen ? 'open' : ''}`} onClick={onClose}>
            <nav className="dashbar" onClick={(e) => e.stopPropagation()}>
                <div className="dashbar-header">
                    <h3>Categorías</h3>
                    <button className="close-dashbar-btn" onClick={onClose}>&times;</button>
                </div>
                <ul className="dashbar-nav">
                    <li className="dashbar-item">
                        <a href="#" className="dashbar-link" onClick={onClose}>Herramientas Manuales</a>
                    </li>
                    <li className="dashbar-item">
                        <a href="#" className="dashbar-link" onClick={onClose}>Herramientas Eléctricas</a>
                    </li>
                    <li className="dashbar-item">
                        <a href="#" className="dashbar-link" onClick={onClose}>Ferretería General</a>
                    </li>
                    <li className="dashbar-item">
                        <a href="#" className="dashbar-link" onClick={onClose}>Materiales de Construcción</a>
                    </li>
                    <li className="dashbar-item">
                        <a href="#" className="dashbar-link" onClick={onClose}>Jardinería</a>
                    </li>
                </ul>
            </nav>
        </div>
    );
};

export default Dashbar;
