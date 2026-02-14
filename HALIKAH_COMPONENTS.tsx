// HALIKAH_COMPONENTS.tsx

import React from 'react';

// Button component
export const Button = ({ label, onClick, variant = 'default', disabled = false }) => {
    return (
        <button className={`btn ${variant}`} onClick={onClick} disabled={disabled}>
            {label}
        </button>
    );
};

// Card component
export const Card = ({ title, children }) => {
    return (
        <div className="card">
            <h2>{title}</h2>
            <div className="card-content">
                {children}
            </div>
        </div>
    );
};

// Status Tag component
export const StatusTag = ({ status }) => {
    return <span className={`status-tag ${status}`}>{status}</span>;
};

// Icon Set component
export const IconSet = ({ icons }) => {
    return (
        <div className="icon-set">
            {icons.map((icon, index) => <span key={index} className="icon">{icon}</span>)}
        </div>
    );
};

// Toggle component
export const Toggle = ({ isOn, handleToggle }) => {
    return (
        <div className={`toggle ${isOn ? 'on' : 'off'}`} onClick={handleToggle}>
            {isOn ? 'On' : 'Off'}
        </div>
    );
};

// Micro-interaction handlers
export const handleHover = (element) => {
    element.style.transform = 'scale(1.05)';
};

export const handleLeave = (element) => {
    element.style.transform = 'scale(1)';
};

export const handleClick = (element) => {
    element.classList.toggle('clicked');
};

export default { Button, Card, StatusTag, IconSet, Toggle, handleHover, handleLeave, handleClick };