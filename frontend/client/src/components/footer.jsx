import React from 'react';
import logo from './assets/icons/lb-logo.svg';
import footer1 from '../components/assets/candle-images/footer-1.svg';
import footer2 from '../components/assets/candle-images/footer-2.svg';
import footer3 from '../components/assets/candle-images/footer-3.svg';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <img src={logo} alt="Logotipo da Lumina Bella" />

                <div className="benefit-items">
                    <img src={footer1} alt="Símbolo de 100% vegetal" />
                    <p>CERA 100% <br /> VEGETAL</p>
                </div>
                <div className="benefit-items">
                    <img src={footer2} alt="Símbolo de cruelty-free" />
                    <p>SEM CRUELDADE<br /> ANIMAL</p>
                </div>
                <div className="benefit-items">
                    <img src={footer3} alt="Símbolo de envio" />
                    <p>ENVIO<br /> NACIONAL</p>
                </div>

                <div className="footer-links">
                    <ul>
                        <li>
                            <button className="link-style" onClick={() => {
                            }}>PRIVACIDADE
                            </button>
                        </li>
                        <li>
                            <button className="link-style" onClick={() => {
                            }}>TERMOS DE USO
                            </button>
                        </li>
                        <li>
                            <button className="link-style" onClick={() => {
                            }}>TROCAS & DEVOLUÇÕES
                            </button>
                        </li>
                    </ul>

                </div>
            </div>
        </footer>
    );
}
