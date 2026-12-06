import React, { useEffect, useRef, useState } from 'react';
import brasaoWebp from 'container:///mnt/data/src/assets/47a8855434cde936-RF_brasao_1024.webp';
import novoQrcode from 'container:///mnt/data/src/assets/7f5e8b6d36e7cc7b-novo-qrcode.png';

const sections = [
  { id: 'inicio', label: 'Início' },
  { id: 'boas-vindas', label: 'Boas-vindas' },
  { id: 'buffet', label: 'Buffet' },
  { id: 'bolo-doces', label: 'Bolo & Doces' },
  { id: 'villas-bar', label: "Villa's Bar" },
];

export default function App() {
  const [active, setActive] = useState('inicio');
  const [showTop, setShowTop] = useState(false);
  const [copied, setCopied] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 600);
      const scrollPos = window.scrollY + 160;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= scrollPos) setActive(s.id);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in'); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopy = () => {
    const ta = document.createElement('textarea');
    ta.value = 'https://rpr3009.github.io/Cardapio-R-F/';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPdf = () => {
    const content = `
%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >> /F2 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> >> >> /Contents 4 0 R >> endobj
4 0 obj << /Length 2000 >> stream
BT
/F2 22 Tf 50 780 Td (Cardapio Oficial - Raphael & Flavia - Novo QR) Tj
/F1 11 Tf 0 -24 Td (06 de dezembro de 2026 - Nosso Casamento - https://rpr3009.github.io/Cardapio-R-F/) Tj
0 -18 Td (QR OFICIAL: novo-qrcode.png - versao final validada) Tj
0 -24 Td (BOAS-VINDAS) Tj
0 -14 Td (E com imensa alegria que celebramos este dia ao seu lado.) Tj
0 -24 Td (BUFFET COMPLETO) Tj
0 -14 Td (Coquetel: Tarteletes, Folhadinhos, Barquete, Torradas, Dadinho) Tj
0 -14 Td (Salgados: Coxinha, Risole, Perola de queijo, Quibe, Croquete, Empadinha, Esfiha) Tj
0 -14 Td (Saladas: Crocante, Antepasto, Mix de folhas - Molhos Rose e Alcaparras) Tj
0 -14 Td (Guarnicoes: Arroz branco, Batata saute, Risoto alho-poro) Tj
0 -14 Td (Massa: Conchiglione 4 queijos ao sugo) Tj
0 -14 Td (Principais: Maminha ao madeira, Strogonoff de frango) Tj
0 -14 Td (Bebidas: Refrigerantes primeira linha, Suco abacaxi, Agua, Cerveja Original) Tj
0 -24 Td (BOLO & DOCES) Tj
0 -14 Td (Bolo: pao de lo branco, doce de leite com nozes, chantilly e raspas chocolate branco) Tj
0 -14 Td (Doces: Camafeu, Delicia dos Alpes, Ourico Nutella, Churros, Brigadeiro, Beijinho, Bicho de pe) Tj
0 -14 Td (Encerramento: Cafe, Cha, Petit four, Pudim) Tj
0 -24 Td (VILLA'S BAR - NOVO QR CODE) Tj
0 -14 Td (Sem alcool: Sex on the Beach, Mojito, Pina Colada, Lagoa Azul, Morango Fresh, Tropical Passion...) Tj
0 -14 Td (Alcoolicos: Sex on the Beach, Mojito, Beijo na Boca, Pina Colada, Jack Daniels, Gin Gordons) Tj
0 -14 Td (Caipirinhas: Cachaca, Vodka, Saque - Limao, Morango, Abacaxi, Kiwi, Maracuja) Tj
0 -40 Td (Brinde a vida, ao amor e a boa companhia! - QR oficial final) Tj
ET
endstream
endobj
xref
0 5
0000000000 65535 f
0000000009 00000 n
0000000058 00000 n
0000000115 00000 n
0000000340 00000 n
trailer << /Size 5 /Root 1 0 R >>
startxref
2450
%%EOF
`;
    const blob = new Blob([content], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Cardapio_Raphael_Flavia_A4_novo_QR.pdf';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
  };

  return (
    <div
      data-safe-area-inset-root
      className="min-h-screen w-full bg-[#FFFEF9] text-[#111827] overflow-x-clip selection:bg-[#E8EEFA]"
      style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)' }}
    >
      {/* HEADER FIXO */}
      <header
        data-safe-area-sticky-top
        className="sticky z-40 backdrop-blur-xl border-b border-[rgba(10,25,47,0.14)] bg-[rgba(255,254,249,0.94)]"
        style={{ top: 'var(--safe-area-inset-top)' } as React.CSSProperties}
      >
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-[#0A192F] text-white flex items-center justify-center serif text-[11px] tracking-wide ring-1 ring-[rgba(10,25,47,0.18)] font-bold">R&F</div>
            <span className="serif font-bold tracking-[0.18em] text-[13px] uppercase text-[#0A192F]">R & F</span>
          </div>

          <nav className="hidden md:flex items-center gap-7">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`sans text-[13.5px] tracking-wide transition-colors ${active === s.id ? 'text-[#0A192F] font-bold' : 'text-[#1E293B] font-semibold hover:text-[#0A192F]'}`}
              >
                {s.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadPdf}
              className="inline-flex h-[38px] items-center justify-center rounded-full bg-[#B68D3F] px-5 text-[13px] font-bold tracking-wide text-white shadow-[0_8px_20px_rgba(182,141,63,0.32)] hover:bg-[#8A6A2E] transition-colors"
            >
              Baixar PDF • Novo QR
            </button>
          </div>
        </div>

        <div className="md:hidden border-t border-[rgba(10,25,47,0.12)] bg-[rgba(255,254,249,0.96)]">
          <div className="flex gap-1 overflow-x-auto px-2 py-2">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12.5px] sans border transition-all font-semibold ${active === s.id ? 'bg-[#0A192F] text-white border-[#0A192F]' : 'bg-white text-[#1E293B] border-[rgba(10,25,47,0.14)]'}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="inicio" className="relative overflow-hidden">
        <div className="floral-corner floral-tl left-0 top-0" />
        <div className="floral-corner floral-br right-0 bottom-0" />
        <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-[56px] sm:py-[84px] lg:py-[108px]">
          <div className="mx-auto max-w-[760px] text-center">
            <div className="reveal mx-auto mb-6 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-[#B68D3F]/60" />
              <span className="serif italic font-semibold text-[11px] tracking-[0.22em] uppercase text-[#0A192F]">Nosso dia especial</span>
              <span className="h-px w-12 bg-[#B68D3F]/60" />
            </div>

            <div className="reveal relative mx-auto mb-8 h-[168px] w-[168px] sm:h-[212px] sm:w-[212px]">
              <div className="absolute inset-0 rounded-full bg-[#E8EEFA]" />
              <img src={brasaoWebp} alt="Brasão Raphael e Flávia" className="relative h-full w-full object-contain drop-shadow-[0_12px_28px_rgba(10,25,47,0.18)] rounded-full" />
            </div>

            <h1 className="reveal script text-[64px] sm:text-[92px] lg:text-[112px] leading-[0.85] text-[#0A192F] [overflow-wrap:anywhere] font-normal">
              Raphael <span className="text-[#6B8BC7]">&</span> Flávia
            </h1>

            <div className="reveal mt-6 flex flex-col items-center gap-4">
              <p className="serif text-[18px] sm:text-[22px] tracking-[0.18em] uppercase font-bold text-[#0A192F]">Nosso Casamento</p>
              <div className="flex items-center gap-4">
                <span className="h-px w-16 bg-[rgba(10,25,47,0.18)]" />
                <span className="sans text-[13px] tracking-[0.2em] uppercase text-[#0A192F] font-bold">06 de dezembro de 2026</span>
                <span className="h-px w-16 bg-[rgba(10,25,47,0.18)]" />
              </div>
              <p className="serif font-medium text-[16px] sm:text-[18px] text-[#111827] max-w-[480px] leading-[1.9] tracking-[0.01em]">
                Uma celebração de amor, fé e boa mesa — criada com carinho para cada convidado, com leitura facilitada e QR Code oficial atualizado.
              </p>
            </div>

            <div className="reveal mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button onClick={() => scrollTo('boas-vindas')} className="inline-flex h-[46px] items-center justify-center rounded-full bg-[#0A192F] px-8 text-[13.5px] tracking-wide text-white hover:bg-[#12284B] transition-colors sans font-bold">
                Ver Cardápio Completo
              </button>
              <button onClick={handleDownloadPdf} className="inline-flex h-[46px] items-center justify-center rounded-full border-2 border-[#B68D3F] bg-white px-8 text-[13.5px] tracking-wide text-[#0A192F] hover:bg-[#FFFEF9] transition-colors sans font-bold">
                Baixar PDF A4 • Novo QR
              </button>
            </div>
          </div>
        </div>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[rgba(10,25,47,0.18)] to-transparent" />
      </section>

      {/* BOAS VINDAS */}
      <section id="boas-vindas" className="relative py-[64px] sm:py-[96px] bg-[#FFFEF9]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-start">
            <div className="reveal">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E8EEFA] px-4 py-1.5 border border-[rgba(10,25,47,0.08)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#6B8BC7]" />
                <span className="sans text-[11px] tracking-[0.18em] uppercase text-[#0A192F] font-bold">Boas-vindas</span>
              </div>
              <h2 className="script mt-6 text-[44px] sm:text-[56px] leading-[0.9] text-[#0A192F]">Bem-vindos à nossa mesa</h2>
              <div className="mt-8 space-y-5">
                <p className="serif text-[18px] leading-[1.9] font-semibold text-[#0F172A] tracking-[0.01em]">
                  É com imensa alegria que celebramos este dia ao seu lado. Cada detalhe deste cardápio foi pensado para aquecer o coração, reunir sorrisos e brindar a história que estamos escrevendo juntos.
                </p>
                <p className="serif text-[17px] leading-[1.9] font-medium text-[#111827] tracking-[0.01em]">
                  Que cada sabor lhe lembre que o amor está nos pequenos gestos — no cuidado da receita, no abraço demorado e na alegria de compartilhar. Texto com alto contraste para leitura confortável.
                </p>
              </div>
              <div className="mt-10 rounded-[20px] border border-[rgba(10,25,47,0.14)] bg-white p-6 sm:p-8 shadow-[0_12px_40px_rgba(10,25,47,0.06)]">
                <div className="flex items-start gap-4">
                  <span className="mt-1 text-[#B68D3F] text-xl font-bold">“</span>
                  <div>
                    <p className="serif font-semibold text-[19px] leading-[1.7] text-[#0A192F] tracking-[0.01em]">O amor é paciente, o amor é bondoso. Não inveja, não se vangloria, não se orgulha. Tudo sofre, tudo crê, tudo espera, tudo suporta.</p>
                    <p className="sans mt-3 text-[12px] tracking-[0.18em] uppercase text-[#0A192F] font-bold">1 Coríntios 13:4-7-8</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal">
              <div className="rounded-[28px] border border-[rgba(10,25,47,0.14)] bg-white p-6 sm:p-8 shadow-[0_16px_48px_rgba(10,25,47,0.08)] text-center">
                <div className="mx-auto flex h-[22px] items-center justify-center gap-2">
                  <span className="h-px w-8 bg-[rgba(10,25,47,0.18)]" />
                  <span className="sans text-[11px] tracking-[0.22em] uppercase text-[#0A192F] font-bold">QR Code Oficial • Novo</span>
                  <span className="h-px w-8 bg-[rgba(10,25,47,0.18)]" />
                </div>
                <div className="mx-auto mt-6 w-full max-w-[300px] rounded-[18px] bg-white p-4 border-2 border-[#0A192F]/10 shadow-[0_8px_24px_rgba(10,25,47,0.06)]">
                  <img src={novoQrcode} alt="QR Code oficial novo - Cardápio Raphael e Flávia" className="w-full h-auto rounded-[12px]" />
                  <p className="sans mt-3 text-[10px] font-bold tracking-wide text-[#0A192F] break-all">rpr3009.github.io/Cardapio-R-F/</p>
                </div>
                <p className="sans mt-5 text-[14px] font-bold text-[#0A192F]">Novo QR Code oficial atualizado</p>
                <p className="serif mt-1 text-[14px] font-medium text-[#111827]">Aponta para versão final do cardápio digital • Alto contraste</p>
                <div className="mt-4 inline-flex rounded-full bg-[#0A192F] px-3 py-1">
                  <span className="sans text-[10px] font-bold text-white tracking-wide">NOVO • VÁLIDO • OFICIAL</span>
                </div>
                <div className="mt-6 flex justify-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#6B8BC7]" />
                  <span className="h-2 w-2 rounded-full bg-[#B68D3F]" />
                  <span className="h-2 w-2 rounded-full bg-[#0A192F]" />
                </div>
              </div>
              <div className="mt-6 rounded-[16px] bg-[#0A192F] px-5 py-4 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-white/15 flex items-center justify-center text-white font-bold">✓</div>
                <p className="sans text-[13px] leading-relaxed text-white font-medium">QR Code novo validado • Link oficial • Versão impressa em PDF A4 frente e verso atualizada.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUFFET */}
      <section id="buffet" className="relative bg-white border-y border-[rgba(10,25,47,0.12)] py-[64px] sm:py-[88px]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="reveal text-center max-w-[640px] mx-auto">
            <span className="sans text-[11px] tracking-[0.22em] uppercase text-[#0A192F] font-bold">Experiência Gastronômica</span>
            <h2 className="script mt-3 text-[48px] sm:text-[64px] leading-[0.9] text-[#0A192F]">Buffet Completo</h2>
            <div className="mx-auto mt-4 h-px w-24 bg-[#B68D3F]/60" />
            <p className="serif mt-4 text-[16px] font-medium text-[#111827]">Textos escurecidos para leitura facilitada • WCAG AA</p>
          </div>

          <div className="mt-12 grid gap-6 sm:gap-8">
            <div className="reveal rounded-[24px] border border-[rgba(10,25,47,0.14)] bg-[#FFFEF9] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline gap-3">
                <h3 className="serif text-[23px] font-bold text-[#0A192F] tracking-[0.01em]">Coquetel de Boas-vindas</h3>
                <span className="sans text-[10px] tracking-[0.2em] uppercase text-[#0A192F] border-2 border-[#B68D3F]/50 rounded-full px-2.5 py-1 font-bold">Recepção</span>
              </div>
              <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
                {['Tarteletes folhados com pastas','Folhadinhos de queijo e frango','Barquete de salpicão','Torradas com patês finos','Dadinho de tapioca com geleia de pimenta','Limonada suíça','Refrigerantes e água'].map((i)=>(
                  <div key={i} className="flex gap-2 py-2.5 border-b border-dashed border-[rgba(10,25,47,0.14)] last:border-0">
                    <span className="text-[#B68D3F] mt-[1px] font-bold">•</span>
                    <span className="serif text-[16px] leading-[1.6] font-semibold text-[#111827] tracking-[0.01em]">{i}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
              <div className="reveal rounded-[24px] border border-[rgba(10,25,47,0.14)] bg-white p-6 sm:p-8 shadow-[0_8px_32px_rgba(10,25,47,0.05)]">
                <h3 className="serif text-[21px] font-bold text-[#0A192F] flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#E8EEFA] text-[#0A192F] text-[12px] font-bold">S</span> Salgados
                </h3>
                <ul className="mt-4 space-y-2">
                  {['Coxinha','Risole misto','Pérola de queijo','Mini quibe recheado','Croquete de palmito','Empadinha','Esfiha de carne'].map((s)=>(
                    <li key={s} className="flex justify-between gap-3 py-2.5 border-b border-[rgba(10,25,47,0.12)] last:border-0">
                      <span className="serif text-[16px] font-semibold text-[#111827]">{s}</span>
                      <span className="sans text-[10px] text-white bg-[#0A192F] uppercase tracking-wide px-2 py-0.5 rounded-full font-bold">quente</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="reveal rounded-[24px] border border-[rgba(10,25,47,0.14)] bg-white p-6 sm:p-8 shadow-[0_8px_32px_rgba(10,25,47,0.05)]">
                <h3 className="serif text-[21px] font-bold text-[#0A192F] flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FFF4D6] text-[#0A192F] text-[12px] font-bold">V</span> Saladas
                </h3>
                <ul className="mt-4 space-y-3">
                  <li className="serif text-[16px] leading-[1.7] font-semibold text-[#111827]">Salada crocante — pepino, maçã, rabanete ao creme de leite</li>
                  <li className="serif text-[16px] leading-[1.7] font-semibold text-[#111827]">Antepasto de berinjela</li>
                  <li className="serif text-[16px] leading-[1.7] font-semibold text-[#111827]">Mix de folhas verdes com tomate seco</li>
                  <li className="mt-4 rounded-[12px] bg-[#FFFEF9] p-3.5 border border-[rgba(10,25,47,0.12)]">
                    <span className="sans text-[11px] uppercase tracking-[0.18em] text-[#0A192F] font-bold">Molhos</span>
                    <p className="serif text-[15px] mt-1 font-semibold text-[#0F172A]">Rosé e Alcaparras com mostarda</p>
                  </li>
                </ul>
              </div>

              <div className="reveal rounded-[24px] border border-[rgba(10,25,47,0.14)] bg-white p-6 sm:p-8">
                <h3 className="serif text-[21px] font-bold text-[#0A192F]">Guarnições & Massa</h3>
                <div className="mt-5 grid grid-cols-2 gap-6">
                  <div>
                    <p className="sans text-[11px] tracking-[0.18em] uppercase text-[#0A192F] mb-2 font-bold">Guarnições</p>
                    <ul className="space-y-1.5">
                      {['Arroz branco','Batata sauté','Risoto de alho-poró'].map(t=>(
                        <li key={t} className="serif text-[15.5px] font-semibold text-[#111827]">— {t}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="sans text-[11px] tracking-[0.18em] uppercase text-[#6B8BC7] mb-2 font-bold">Massa</p>
                    <p className="serif text-[15.5px] leading-snug font-semibold text-[#111827]">Conchiglione quatro queijos ao molho sugo</p>
                  </div>
                </div>
              </div>

              <div className="reveal rounded-[24px] bg-[#0A192F] p-6 sm:p-8 text-white relative overflow-hidden">
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/5" />
                <h3 className="serif text-[21px] font-bold text-white">Pratos Principais</h3>
                <div className="mt-5 space-y-4">
                  <div className="flex gap-3">
                    <span className="h-6 w-6 rounded-full bg-white/15 flex items-center justify-center text-[11px] font-bold">1</span>
                    <div>
                      <p className="serif text-[17px] font-semibold text-white">Maminha ao molho madeira</p>
                      <p className="sans text-[12px] text-white/80 mt-1 font-medium">Corte macio, molho encorpado</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="h-6 w-6 rounded-full bg-white/15 flex items-center justify-center text-[11px] font-bold">2</span>
                    <div>
                      <p className="serif text-[17px] font-semibold text-white">Strogonoff de frango</p>
                      <p className="sans text-[12px] text-white/80 mt-1 font-medium">Clássico cremoso da casa</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 rounded-[12px] bg-white/10 p-3 border border-white/15">
                  <p className="sans text-[10px] uppercase tracking-[0.18em] text-white/70 font-bold">Bebidas Buffet</p>
                  <p className="serif text-[14px] mt-1 leading-snug text-white font-medium">Refrigerantes primeira linha, Suco natural de abacaxi, Água mineral, Cerveja Original</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOLO & DOCES */}
      <section id="bolo-doces" className="relative py-[64px] sm:py-[88px] bg-[#FFFEF9]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-start">
            <div className="reveal lg:sticky lg:top-[112px]">
              <span className="sans text-[11px] tracking-[0.22em] uppercase text-[#0A192F] font-bold">Momento doce</span>
              <h2 className="script mt-2 text-[48px] sm:text-[60px] leading-[0.9] text-[#0A192F]">Bolo & Doces</h2>
              <p className="serif mt-4 text-[17px] leading-[1.9] font-medium text-[#111827]">O encerramento perfeito — feito para compartilhar, fotografar e guardar na memória. Texto com contraste reforçado.</p>
              <div className="mt-8 rounded-[20px] border border-[rgba(10,25,47,0.14)] bg-white p-6 flex gap-4">
                <div className="h-12 w-12 rounded-full bg-[#E8EEFA] flex items-center justify-center text-[#0A192F] serif font-bold text-[18px]">♥</div>
                <div>
                  <p className="serif text-[16px] font-semibold text-[#0A192F] italic">“Cada doce conta um pedacinho da nossa história.”</p>
                  <p className="sans text-[11px] uppercase tracking-[0.18em] text-[#111827] mt-1 font-bold">Flávia & Raphael</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="reveal rounded-[24px] border border-[rgba(10,25,47,0.14)] bg-white p-6 sm:p-8 shadow-[0_12px_40px_rgba(10,25,47,0.06)]">
                <div className="flex items-center justify-between">
                  <h3 className="serif text-[23px] font-bold text-[#0A192F]">Bolo</h3>
                  <span className="rounded-full bg-[#0A192F] px-3 py-1 sans text-[10px] uppercase tracking-wide text-white font-bold">clássico</span>
                </div>
                <p className="serif mt-4 text-[17px] leading-[1.8] font-medium text-[#111827]">Massa branca pão de ló, recheio de doce de leite com nozes, cobertura de chantilly com raspas de chocolate branco.</p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#FFFEF9] border border-[rgba(10,25,47,0.14)] px-3.5 py-1.5">
                  <span className="text-[12px]">🍨</span>
                  <span className="sans text-[12px] text-[#0A192F] font-bold">Acompanhamento: sorvete de creme</span>
                </div>
              </div>

              <div className="reveal rounded-[24px] border border-[rgba(10,25,47,0.14)] bg-white p-6 sm:p-8">
                <h3 className="serif text-[21px] font-bold text-[#0A192F]">Doces Finos</h3>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { n: 'Camafeu de nozes com fondant', t: 'tradicional' },
                    { n: 'Delícia dos Alpes', t: 'clássico alpino' },
                    { n: 'Ouriço de Nutella', t: 'cremoso' },
                    { n: 'Churros', t: 'doce de leite' },
                    { n: 'Brigadeiro', t: 'belga' },
                    { n: 'Beijinho', t: 'coco fresco' },
                    { n: 'Bicho de pé', t: 'morango' },
                  ].map((d)=>(
                    <div key={d.n} className="flex items-center justify-between rounded-[12px] bg-[#FFFEF9] px-4 py-3 border border-[rgba(10,25,47,0.12)]">
                      <span className="serif text-[15px] font-semibold text-[#111827]">{d.n}</span>
                      <span className="sans text-[9px] uppercase tracking-wide text-[#1E293B] font-bold">{d.t}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="reveal rounded-[20px] bg-gradient-to-br from-[#FFF8E8] to-white border border-[#B68D3F]/30 p-5 sm:p-6 flex flex-wrap gap-3 items-center">
                <span className="sans text-[11px] uppercase tracking-[0.18em] text-[#0A192F] font-bold">Encerramento</span>
                <div className="h-px w-6 bg-[#B68D3F]/40 hidden sm:block" />
                <div className="flex flex-wrap gap-2">
                  {['Café','Chá','Petit four','Pudim de leite'].map((c)=>(
                    <span key={c} className="rounded-full bg-white border border-[rgba(10,25,47,0.14)] px-3 py-1 serif text-[14px] font-semibold text-[#111827]">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VILLA'S BAR */}
      <section id="villas-bar" className="relative bg-white border-y border-[rgba(10,25,47,0.12)] py-[64px] sm:py-[88px] overflow-hidden">
        <div className="absolute left-0 top-0 w-[380px] h-[380px] bg-[#E8EEFA] rounded-full blur-[48px] opacity-50 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute right-0 bottom-0 w-[420px] h-[420px] bg-[#FFF4D6] rounded-full blur-[52px] opacity-60 translate-x-1/3 translate-y-1/3" />
        <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="reveal text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(10,25,47,0.14)] bg-[#FFFEF9] px-4 py-1.5">
              <span className="sans text-[10px] tracking-[0.22em] uppercase text-[#0A192F] font-bold">Open Bar</span>
              <span className="h-1 w-1 rounded-full bg-[#B68D3F]" />
              <span className="script text-[16px] text-[#0A192F] font-bold">Villa's</span>
            </div>
            <h2 className="script mt-4 text-[52px] sm:text-[68px] leading-[0.9] text-[#0A192F]">Villa's Bar Completo</h2>
            <p className="serif mt-3 text-[17px] font-medium text-[#111827] max-w-[560px] mx-auto">Dois universos de sabor — refrescância sem álcool e clássicos com personalidade. Legibilidade reforçada.</p>
          </div>

          <div className="mt-10 grid lg:grid-cols-2 gap-6 sm:gap-8">
            <div className="reveal rounded-[24px] border border-[rgba(10,25,47,0.14)] bg-[#FFFEF9] p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <h3 className="serif text-[21px] font-bold text-[#0A192F]">Sem Álcool</h3>
                <span className="sans text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-white border border-[rgba(10,25,47,0.14)] text-[#0A192F] font-bold">Refrescantes</span>
              </div>
              <div className="mt-6 space-y-6">
                <div>
                  <p className="sans text-[11px] uppercase tracking-[0.18em] text-[#0A192F] font-bold mb-3">Clássicos autorais</p>
                  <div className="grid grid-cols-1 gap-2.5">
                    {['Sex on the Beach (versão sem álcool)','Mojito (sem álcool)','Beijo na Boca','Piña Colada (sem álcool)','Espanhola (sem álcool)','Lagoa Azul (sem álcool)'].map((d)=>(
                      <div key={d} className="flex items-center gap-3 rounded-[12px] bg-white border border-[rgba(10,25,47,0.12)] px-4 py-2.5">
                        <span className="h-6 w-6 rounded-full bg-[#E8EEFA] flex items-center justify-center text-[10px] text-[#0A192F] font-bold">◍</span>
                        <span className="serif text-[15px] font-semibold text-[#111827]">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="sans text-[11px] uppercase tracking-[0.18em] text-[#0A192F] font-bold mb-3">Combinações Refrescantes</p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { n: 'Morango Fresh', d: 'morango • limão • hortelã' },
                      { n: 'Tropical Passion', d: 'maracujá • laranja' },
                      { n: 'Sunrise Tropical', d: 'abacaxi • laranja' },
                      { n: 'Melancia Refrescante', d: 'melancia • limão' },
                    ].map((c)=>(
                      <div key={c.n} className="rounded-[12px] bg-white border border-[rgba(10,25,47,0.12)] p-3">
                        <p className="serif text-[14.5px] font-bold text-[#0A192F]">{c.n}</p>
                        <p className="sans text-[11px] text-[#1E293B] mt-0.5 font-medium">{c.d}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-[12px] bg-white p-3 border border-dashed border-[#6B8BC7]/40">
                  <p className="sans text-[10px] uppercase tracking-[0.18em] text-[#0A192F] font-bold">Outras sem álcool</p>
                  <div className="mt-2 flex gap-2">
                    {['Green Apple','Blue Tropical'].map((o)=>(
                      <span key={o} className="rounded-full bg-[#E8EEFA] px-3 py-1 serif text-[13px] font-semibold text-[#0A192F]">{o}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal rounded-[24px] bg-[#0A192F] p-6 sm:p-8 text-white relative overflow-hidden">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/5" />
              <div className="relative flex items-center justify-between">
                <h3 className="serif text-[21px] font-bold text-white">Alcoólicas</h3>
                <span className="sans text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-white/15 border border-white/15 text-white font-bold">Bar Premium</span>
              </div>
              <div className="relative mt-6 space-y-6">
                <div>
                  <p className="sans text-[11px] uppercase tracking-[0.18em] text-white/70 font-bold mb-3">Drinks Clássicos</p>
                  <div className="grid grid-cols-1 gap-2.5">
                    {['Sex on the Beach','Mojito','Beijo na Boca','Piña Colada','Espanhola','Lagoa Azul'].map((d)=>(
                      <div key={d} className="flex items-center justify-between rounded-[12px] bg-white/10 border border-white/15 px-4 py-2.5">
                        <span className="serif text-[15px] font-semibold text-white">{d}</span>
                        <span className="sans text-[9px] uppercase tracking-wide text-white/60 font-bold">assinatura</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="rounded-[14px] bg-white/10 border border-white/15 p-4">
                    <p className="sans text-[10px] uppercase tracking-[0.18em] text-white/70 font-bold">Doses / Destilados</p>
                    <ul className="mt-2 space-y-1">
                      {["Jack Daniel's Old No.7","Johnnie Walker Red Label","Gin Gordon's"].map((j)=>(
                        <li key={j} className="serif text-[14px] text-white font-medium">• {j}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-[14px] bg-white/10 border border-white/15 p-4">
                    <p className="sans text-[10px] uppercase tracking-[0.18em] text-white/70 font-bold">Caipirinhas</p>
                    <p className="sans text-[11px] text-white/60 mt-2 font-bold">Bases</p>
                    <p className="serif text-[13.5px] text-white font-medium">Cachaça • Vodka • Saquê</p>
                    <p className="sans text-[11px] text-white/60 mt-2 font-bold">Frutas</p>
                    <p className="serif text-[13.5px] text-white leading-snug font-medium">Limão • Morango • Abacaxi • Kiwi • Maracujá</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal mt-8 flex items-center justify-center gap-3 text-[#0A192F]">
            <span className="h-px w-12 bg-[rgba(10,25,47,0.18)]" />
            <span className="sans text-[11px] tracking-wide font-bold">Beba com moderação • Aproveite cada brinde</span>
            <span className="h-px w-12 bg-[rgba(10,25,47,0.18)]" />
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="relative py-[64px] sm:py-[96px] bg-[#FFFEF9]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          <div className="reveal mx-auto max-w-[880px] rounded-[28px] border border-[rgba(10,25,47,0.14)] bg-white shadow-[0_20px_60px_rgba(10,25,47,0.08)] overflow-hidden">
            <div className="grid md:grid-cols-[1.1fr_0.9fr]">
              <div className="p-7 sm:p-10">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#FFFEF9] border border-[rgba(10,25,47,0.14)] flex items-center justify-center serif text-[11px] text-[#0A192F] font-bold">R&F</div>
                  <span className="sans text-[11px] tracking-[0.2em] uppercase text-[#0A192F] font-bold">Leve com você • Novo QR</span>
                </div>
                <h2 className="script mt-4 text-[40px] sm:text-[52px] leading-[0.9] text-[#0A192F]">Leve o cardápio com você</h2>
                <p className="serif mt-4 text-[17px] leading-[1.9] font-medium text-[#111827]">Salve a versão completa em PDF A4 frente e verso — com novo QR Code oficial final, perfeita para impressão e lembrança.</p>

                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <button onClick={handleDownloadPdf} className="inline-flex h-[48px] items-center justify-center rounded-full bg-[#B68D3F] px-7 text-[14px] font-bold text-white shadow-[0_10px_24px_rgba(182,141,63,0.32)] hover:bg-[#8A6A2E] transition-colors sans">
                    Baixar PDF A4 • Novo QR
                  </button>
                  <button onClick={handleCopy} className="inline-flex h-[48px] items-center justify-center rounded-full border-2 border-[#0A192F] bg-white px-7 text-[14px] font-bold text-[#0A192F] hover:bg-[#E8EEFA] transition-colors sans">
                    {copied ? 'Link copiado! • Novo QR' : 'Compartilhar link oficial'}
                  </button>
                </div>

                <div className="mt-10 border-t border-[rgba(10,25,47,0.12)] pt-6 space-y-3">
                  <p className="serif italic text-[16px] leading-relaxed text-[#0A192F] font-semibold">“Agora, pois, permanecem a fé, a esperança e o amor, estes três; mas o maior destes é o amor.”</p>
                  <p className="sans text-[11px] uppercase tracking-[0.18em] text-[#111827] font-bold">1 Coríntios 13:13</p>
                  <p className="script text-[30px] text-[#B68D3F] mt-2 font-normal">Brinde à vida, ao amor e à boa companhia!</p>
                </div>
              </div>

              <div className="bg-[#0A192F] p-7 sm:p-10 flex flex-col justify-between text-white relative overflow-hidden">
                <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-white/5" />
                <div className="relative">
                  <p className="sans text-[10px] tracking-[0.22em] uppercase text-white/60 font-bold">Informações</p>
                  <h3 className="serif mt-3 text-[22px] leading-snug font-bold text-white">Raphael & Flávia</h3>
                  <p className="sans mt-2 text-[13px] text-white/80 font-medium">06 de dezembro de 2026</p>
                  <div className="mt-8 rounded-[16px] bg-white p-2 border border-white/10 w-fit shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
                    <img src={novoQrcode} alt="Miniatura novo QR Code" className="h-[108px] w-[108px] rounded-[8px] object-contain" />
                  </div>
                  <p className="sans mt-3 text-[11px] text-white/80 font-medium leading-snug">Novo QR Code oficial • rpr3009.github.io/Cardapio-R-F/</p>
                  <p className="sans mt-1 text-[10px] text-white/60 font-bold">Versão final validada pelos noivos</p>
                </div>
                <div className="relative mt-10 flex items-center gap-2 text-white/50 sans text-[10px] uppercase tracking-wide font-bold">
                  <span className="h-px w-8 bg-white/20" />
                  Com amor, R&F • Novo QR
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 text-center">
            <p className="sans text-[11px] tracking-[0.18em] uppercase text-[#0A192F] font-bold">© 2026 Raphael & Flávia • Cardápio Oficial • Novo QR Code • Feito com carinho • Leitura facilitada</p>
          </div>
        </div>
      </section>

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 md:hidden">
        <button onClick={handleDownloadPdf} className="inline-flex h-[44px] items-center gap-2 rounded-full bg-[#B68D3F] px-5 text-[13px] font-bold text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)]">
          <span>⬇</span> Baixar PDF • Novo QR
        </button>
      </div>

      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-5 right-4 md:bottom-6 md:right-6 z-30 h-11 w-11 rounded-full bg-[#0A192F] text-white shadow-[0_12px_32px_rgba(0,0,0,0.22)] flex items-center justify-center hover:bg-[#13294B] transition-colors font-bold" aria-label="Voltar ao topo">
          ↑
        </button>
      )}
    </div>
  );
}
