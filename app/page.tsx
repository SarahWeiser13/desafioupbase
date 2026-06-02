"use client";
import { useState } from "react";
import "./globals.css";

export default function Home() {
  const [charCount, setCharCount] = useState(0);

  return (
    <div className="showcase">

      {/* ===== TELA 1 - FORMULÁRIO ===== */}
      <div className="phone">
        <main className="container">
          <button className="backButton" aria-label="Voltar">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 19l-7-7 7-7" stroke="#6B21D6" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <h1 className="title">
            Para começarmos, precisamos de alguns dados
          </h1>

          <div className="form">
            <div className="fieldGroup">
              <input className="input" placeholder="Nome do imóvel" />
              <p className="helper">
                O nome do imóvel será exibido na sua tela inicial e na reserva para o hóspede
              </p>
            </div>

            <div className="fieldGroup">
              <div className="textareaWrapper">
                <textarea
                  className="textarea"
                  placeholder="Descrição"
                  maxLength={250}
                  onChange={(e) => setCharCount(e.target.value.length)}
                />
                <span className="charCount">{charCount}/250</span>
              </div>
            </div>

            <input className="input" placeholder="CEP" />
            <input className="input" placeholder="Endereço" />

            <div className="row">
              <input className="input" placeholder="Número" />
              <input className="input" placeholder="Complemento" />
            </div>

            <div className="row">
              <input className="input" placeholder="Cidade" />
              <div className="selectWrapper">
                <select className="select">
                  <option value="">UF</option>
                  <option>AC</option><option>AL</option><option>AP</option>
                  <option>AM</option><option>BA</option><option>CE</option>
                  <option>DF</option><option>ES</option><option>GO</option>
                  <option>MA</option><option>MT</option><option>MS</option>
                  <option>MG</option><option>PA</option><option>PB</option>
                  <option>PR</option><option>PE</option><option>PI</option>
                  <option>RJ</option><option>RN</option><option>RS</option>
                  <option>RO</option><option>RR</option><option>SC</option>
                  <option>SP</option><option>SE</option><option>TO</option>
                </select>
                <svg className="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9l6 6 6-6" stroke="#6B21D6" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          <div className="footer">
            <button className="continueBtn">Continuar</button>
          </div>
        </main>
      </div>

      {/* ===== TELA 2 - TELA INICIAL ===== */}
      <div className="phone">
        <main className="homeContainer">
          <div className="homeHeader">
            <button className="backButton" aria-label="Voltar">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M15 19l-7-7 7-7" stroke="#6B21D6" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="cadastrarBtn">
              <span>+</span> Cadastrar Imóvel
            </button>
          </div>

          <h1 className="welcomeTitle">Bem-vindo, Raphael!</h1>

          <div className="filters">
            <button className="filterActive">Todos os flats</button>
            <button className="filterInactive">Indisponíveis</button>
          </div>

          <div className="card">
            <div className="cardImage">
              <img src="/imovel.jpg" alt="Poundsflats Aquário" />
              <div className="cardDots">
                <span className="dot active"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>
            </div>
            <div className="cardInfo">
              <div className="cardLeft">
                <p className="cardName">Poundsflats Aquário</p>
                <p className="cardLocation">Santos, SP</p>
              </div>
              <div className="cardRight">
                <div className="cardRating">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#F5A623">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  <span>4.5</span>
                </div>
                <p className="cardPrice">Diária: R$97</p>
              </div>
            </div>
          </div>

          <div className="homeFooter">
            <nav className="bottomNav">
              <button className="navItem active">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="7" height="7" rx="1" stroke="white" strokeWidth="2"/>
                  <rect x="14" y="3" width="7" height="7" rx="1" stroke="white" strokeWidth="2"/>
                  <rect x="3" y="14" width="7" height="7" rx="1" stroke="white" strokeWidth="2"/>
                  <rect x="14" y="14" width="7" height="7" rx="1" stroke="white" strokeWidth="2"/>
                </svg>
              </button>
              <button className="navItem">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="4" width="18" height="17" rx="2" stroke="#aaa" strokeWidth="2"/>
                  <path d="M3 9h18" stroke="#aaa" strokeWidth="2"/>
                  <path d="M8 2v4M16 2v4" stroke="#aaa" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <button className="navItem">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M4 6h16M4 10h16M4 14h10" stroke="#aaa" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <button className="navItem">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                    stroke="#aaa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="navItem">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8" r="4" stroke="#aaa" strokeWidth="2"/>
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#aaa" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </nav>
          </div>
        </main>
      </div>

    </div>
  );
}