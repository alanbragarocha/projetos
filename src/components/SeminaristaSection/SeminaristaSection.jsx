import React from 'react';
import { dadosIgreja } from '../../data/churchData';
import './SeminaristaSection.css';

const SeminaristaSection = () => {
  const { seminarista } = dadosIgreja;

  return (
    <section className="seminarista-section" id="seminarista">
      <div className="container">
        <div className="seminarista-container">
          <div className="seminarista-imagem">
            <div className="seminarista-foto-oval">
              <img
                src={seminarista.foto}
                alt={seminarista.nome}
                width="400"
                height="400"
              />
            </div>
          </div>

          <div className="seminarista-conteudo">
            <div className="pastor-info"> {/* Reusando a classe pastor-info para estilo base se disponível */}
              <span className="seminarista-label">Seminarista</span>
              <h3 className="seminarista-nome">{seminarista.nome}</h3>
              
              <p className="seminarista-text">
                {seminarista.biografia}
              </p>
              
              <p className="seminarista-text">
                {seminarista.descricao}
              </p>

              <div className="seminarista-contato-info">
                <p className="seminarista-text">
                  {seminarista.contato}
                </p>
                <a 
                  href={seminarista.whatsapp} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-whatsapp"
                >
                  <i className="fab fa-whatsapp"></i> Conversar pelo WhatsApp
                </a>
              </div>

              <div className="seminarista-agenda">
                <p className="seminarista-text destaque">
                  {seminarista.agenda}
                </p>
              </div>

              <p className="seminarista-text oracao">
                <strong>{seminarista.pedidoOracao}</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeminaristaSection;
