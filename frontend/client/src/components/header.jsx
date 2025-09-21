import React from 'react';
import logo from './assets/icons/lb-logo.svg';
import '../css/header.css';

export default function Header() {
    return (
        <header className="header">
            <div className="nav-wrapper">
                <img src={logo} alt="Logotipo da Lumina Bella"/>

                <nav>
                    <ul>
                        <li><a href="#home">HOME</a></li>
                        <li><a href="#creations">CRIAÇÕES</a></li>
                        <li><a href="#services">SERVIÇOS</a></li>
                        <li><a href="#about">SOBRE NÓS</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
