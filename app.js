/* ==========================================================================
   Casa do Doce — Vila Artesanal (Santa Rita do Passa Quatro - SP)
   Author: anderson d camilo | JC Digital Agency
   ========================================================================== */

/* ===================================================================== */
/* CONFIGURAÇÃO CENTRAL DA ASSOCIAÇÃO (Fácil atualização pela equipe)    */
/* ===================================================================== */
const CASA_DOCE_CONFIG = {
  brandName: "Casa do Doce — Vila Artesanal",
  city: "Santa Rita do Passa Quatro - SP",
  instagramUrl: "https://www.instagram.com/casa.doce.srp4/",
  // Atualize aqui com o número oficial do WhatsApp da Associação (DDI + DDD + Número)
  whatsappNumber: "5519999715758",
  googlePlaceId: "ChIJ9dGPXyYfuJQRkmEvv4sOvag",
  googleMapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJ9dGPXyYfuJQRkmEvv4sOvag",
  // Link oficial direto que abre a caixa de avaliação 5 estrelas da Casa do Doce no Google:
  googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJ9dGPXyYfuJQRkmEvv4sOvag",
  // Vídeo ambiente atual (flor suave). Quando o vídeo da influenciadora estiver pronto, basta colar o caminho/link .mp4 aqui:
  heroBgVideoUrl: "assets/hero-vila.mp4",
  influencerVideoUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  influencerFallbackUrl: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  influencerTitle: "Por Dentro da Casa do Doce",
  influencerSubtitle: "Um passeio sensorial pelos aromas, tachos artesanais e peças feitas à mão em Santa Rita do Passa Quatro."
};

// 1. Utilitário de Toast Notification (sem uso de alert)
let toastTimeout;
function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 3600);
}

// 2. Menu Mobile
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('hidden');
}
function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.add('hidden');
}

// 3. Status Dinâmico de Funcionamento (Horário de Brasília)
let isCasaDoceCurrentlyOpen = false;

function updateLiveOpeningStatus() {
  const badgeText = document.getElementById('live-status-text');
  const badgeDot = document.getElementById('live-status-dot');
  const floatingBtn = document.getElementById('floating-wa-btn');
  const floatingDot = document.getElementById('floating-wa-status-dot');
  const floatingTooltip = document.getElementById('floating-wa-tooltip');

  try {
    const now = new Date();
    const spString = now.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' });
    const spDate = new Date(spString);
    const day = spDate.getDay(); // 0=Dom, 4=Qui, 5=Sex, 6=Sab
    const hour = spDate.getHours() + spDate.getMinutes() / 60;

    let isOpen = false;
    let label = 'Abre Quinta às 13h • Praça da Estação';

    if (day === 4 && hour >= 13 && hour < 22) {
      isOpen = true;
      label = 'Aberto Agora (Quinta Gourmet até 22h)';
    } else if ((day === 5 || day === 6) && hour >= 9 && hour < 18) {
      isOpen = true;
      label = 'Aberto Agora • Hoje até 18h';
    } else if (day === 0 && hour >= 9 && hour < 14) {
      isOpen = true;
      label = 'Aberto Agora • Domingo até 14h';
    } else if (day === 4 && hour < 13) {
      label = 'Abre Hoje às 13h (Happy Hour até 22h)';
    } else if ((day === 5 || day === 6) && hour < 9) {
      label = 'Abre Hoje às 09h • Santa Rita do Passa Quatro';
    } else if (day === 0 && hour < 9) {
      label = 'Abre Hoje às 09h • Domingo Artesanal';
    }

    isCasaDoceCurrentlyOpen = isOpen;
    if (badgeText) badgeText.textContent = label;

    if (isOpen) {
      if (badgeDot) badgeDot.className = 'w-2 h-2 rounded-full bg-emerald-400 animate-pulse';
      if (floatingBtn) {
        floatingBtn.className = 'relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-500 focus:outline-none bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white border border-emerald-300/40 wa-pulse-active hover:scale-105';
      }
      if (floatingDot) {
        floatingDot.className = 'absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-300 border-2 border-espresso-950';
      }
      if (floatingTooltip) {
        floatingTooltip.textContent = 'Atendimento Online Agora';
      }
    } else {
      if (badgeDot) badgeDot.className = 'w-2 h-2 rounded-full bg-gold-400';
      if (floatingBtn) {
        floatingBtn.className = 'relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-500 focus:outline-none bg-zinc-600/90 hover:bg-zinc-500 text-zinc-200 border border-zinc-400/30 shadow-lg opacity-85 hover:opacity-100';
      }
      if (floatingDot) {
        floatingDot.className = 'absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-zinc-400 border-2 border-espresso-950';
      }
      if (floatingTooltip) {
        floatingTooltip.textContent = 'Fora do Horário • Deixe seu recado';
      }
    }
  } catch (e) {
    if (badgeText) badgeText.textContent = 'Quinta a Domingo • Praça da Estação';
  }
}

// 4. WhatsApp Concierge & Botão Flutuante Inteligente
function openWhatsAppConcierge(topic, defaultMessage) {
  const whatsappModal = document.getElementById('whatsapp-modal');
  if (!whatsappModal) return;
  document.getElementById('wa-modal-topic').textContent = topic;
  document.getElementById('wa-modal-message').value = defaultMessage;
  whatsappModal.classList.remove('hidden');
  whatsappModal.classList.add('flex');
}

function closeWhatsAppModal() {
  const whatsappModal = document.getElementById('whatsapp-modal');
  if (!whatsappModal) return;
  whatsappModal.classList.add('hidden');
  whatsappModal.classList.remove('flex');
}

function confirmSendWhatsApp() {
  const message = document.getElementById('wa-modal-message').value.trim();
  if (!message) {
    showToast('Digite uma mensagem antes de abrir o WhatsApp.');
    return;
  }
  const cleanNumber = CASA_DOCE_CONFIG.whatsappNumber.replace(/\D/g, '');
  const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
  closeWhatsAppModal();
}

function handleFloatingWhatsAppClick() {
  if (isCasaDoceCurrentlyOpen) {
    openWhatsAppConcierge(
      'Atendimento Online • Casa do Doce',
      'Olá, Casa do Doce! Vi que vocês estão abertos agora e gostaria de tirar uma dúvida sobre os produtos.'
    );
  } else {
    openWhatsAppConcierge(
      'Deixar Recado • Fora do Horário',
      'Olá, Casa do Doce! Estou visitando o site fora do horário de funcionamento e gostaria de deixar um recado para o próximo dia de abertura.'
    );
  }
}

// 5. Passaporte VIP Digital (Código Único Rastreável por Visitante)
function buildTraceableVipCode(name, whatsapp) {
  const cleanParts = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z\s]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  let initials = 'CD';
  if (cleanParts.length >= 2) {
    initials = (cleanParts[0][0] + cleanParts[cleanParts.length - 1][0]).toUpperCase();
  } else if (cleanParts.length === 1) {
    initials = cleanParts[0].substring(0, 2).toUpperCase().padEnd(2, 'X');
  }

  const digitsOnly = whatsapp.replace(/\D/g, '');
  const phoneTail = digitsOnly.length >= 4
    ? digitsOnly.slice(-4)
    : String(Math.floor(1000 + Math.random() * 9000));

  const dayToken = String(new Date().getDate()).padStart(2, '0');
  return `VIP-${initials}${phoneTail}-${dayToken}`;
}

function formatValidityDate(daysAhead) {
  const target = new Date();
  target.setDate(target.getDate() + daysAhead);
  return target.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function generateVipPassport(event) {
  event.preventDefault();
  const name = document.getElementById('vip-name').value.trim();
  const city = document.getElementById('vip-city').value.trim();
  const whatsapp = document.getElementById('vip-whatsapp').value.trim();
  const interest = document.getElementById('vip-interest').value;

  if (!name || !city || !whatsapp) {
    showToast('Por favor, preencha seu nome, cidade e WhatsApp.');
    return;
  }

  const code = buildTraceableVipCode(name, whatsapp);
  const validUntil = formatValidityDate(30);

  const visitorData = { name, city, whatsapp, interest, code, validUntil };
  try {
    localStorage.setItem('casaDoceVipPassport', JSON.stringify(visitorData));
  } catch (err) {
    // Ignora caso storage esteja bloqueado
  }

  renderVipVoucher(visitorData);
  showToast('Passaporte VIP emitido com sucesso!');
}

function renderVipVoucher(data) {
  document.getElementById('vip-form-container').classList.add('hidden');
  document.getElementById('vip-voucher-card').classList.remove('hidden');

  document.getElementById('voucher-guest-title').textContent = data.name;
  document.getElementById('voucher-guest-meta').textContent = `${data.city} • ${data.interest}`;
  document.getElementById('voucher-code-display').textContent = data.code;

  const validityEl = document.getElementById('voucher-validity-display');
  if (validityEl) {
    validityEl.textContent = data.validUntil ? `Válido até ${data.validUntil}` : 'Válido por 30 dias';
  }

  const waBtn = document.getElementById('voucher-whatsapp-btn');
  waBtn.onclick = function () {
    const msg = `Olá, Casa do Doce! Assinei o Livro de Visitas Digital no site e emiti meu Passaporte VIP:\n\n*Titular:* ${data.name}\n*Cidade:* ${data.city}\n*Interesse:* ${data.interest}\n*Código VIP (10% OFF):* ${data.code}\n*Validade:* ${data.validUntil || '30 dias'}`;
    openWhatsAppConcierge('Validar Passaporte VIP (10% OFF)', msg);
  };
}

function copyVoucherCode() {
  const code = document.getElementById('voucher-code-display').textContent;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).catch(() => {});
  } else {
    const tempInput = document.createElement('input');
    tempInput.value = code;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
  }
  showToast(`Código ${code} copiado!`);
}

function resetVipForm() {
  try {
    localStorage.removeItem('casaDoceVipPassport');
  } catch (err) {}
  document.getElementById('vip-passport-form').reset();
  document.getElementById('vip-voucher-card').classList.add('hidden');
  document.getElementById('vip-form-container').classList.remove('hidden');
}

// 6. Seletor Interativo de Distância de Cidades Turísticas
function selectOriginCity(cityName, distanceInfo) {
  document.getElementById('selected-city-name').textContent = `Saindo de ${cityName}:`;
  document.getElementById('selected-city-distance').textContent = distanceInfo;

  document.querySelectorAll('.city-pill').forEach((btn) => {
    if (btn.textContent.trim() === cityName) {
      btn.className = 'city-pill active px-3.5 py-1.5 rounded-full text-xs font-semibold bg-copper-500 text-white transition';
    } else {
      btn.className = 'city-pill px-3.5 py-1.5 rounded-full text-xs font-semibold bg-espresso-800 text-linen-200 hover:bg-espresso-700 transition';
    }
  });
}

// 7. Filtro & Busca Inteligente na Curadoria
let activeCuradoriaCategory = 'todos';

function setCuradoriaCategory(cat) {
  activeCuradoriaCategory = cat;
  document.querySelectorAll('.curadoria-pill').forEach((pill) => {
    if (pill.getAttribute('data-cat') === cat) {
      pill.className = 'curadoria-pill px-4 py-2 rounded-full text-xs font-semibold bg-copper-500 text-white border border-gold-400/40 transition';
    } else {
      pill.className = 'curadoria-pill px-4 py-2 rounded-full text-xs font-semibold bg-espresso-800 text-linen-200 hover:bg-espresso-700 border border-gold-400/20 transition';
    }
  });
  filterCuradoria();
}

function filterCuradoria() {
  const searchInput = document.getElementById('curadoria-search');
  const clearBtn = document.getElementById('clear-search-btn');
  const query = searchInput.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  if (query.length > 0) {
    clearBtn.classList.remove('hidden');
  } else {
    clearBtn.classList.add('hidden');
  }

  let visibleCount = 0;
  document.querySelectorAll('.curadoria-card').forEach((card) => {
    const cardCat = card.getAttribute('data-category');
    const rawText = (card.getAttribute('data-keywords') + ' ' + card.textContent)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    const matchesCat = activeCuradoriaCategory === 'todos' || cardCat === activeCuradoriaCategory;
    const matchesSearch = query === '' || rawText.includes(query);

    if (matchesCat && matchesSearch) {
      card.classList.remove('hidden');
      visibleCount++;
    } else {
      card.classList.add('hidden');
    }
  });

  const emptyState = document.getElementById('curadoria-empty');
  if (visibleCount === 0) {
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
  }
}

function resetCuradoriaFilter() {
  document.getElementById('curadoria-search').value = '';
  setCuradoriaCategory('todos');
}

// 8. Atelier Interativo de Cestas & Kits Presente
let selectedKitPackaging = 'Caixa de Madeira Rústica com Laço';
let selectedKitItems = new Set(['Mel Puro & Geleia Artesanal', 'Queijos Gourmet & Produtos de Cabra']);

function selectKitPackaging(pkgName) {
  selectedKitPackaging = pkgName;
  const summaryPkgEl = document.getElementById('kit-summary-pkg');
  if (summaryPkgEl) {
    summaryPkgEl.textContent = pkgName;
  }

  document.querySelectorAll('#kit-packaging-options .kit-pkg-btn').forEach((btn) => {
    const onclickAttr = btn.getAttribute('onclick') || '';
    if (onclickAttr.includes(pkgName)) {
      btn.className = 'kit-pkg-btn active p-4 rounded-2xl border-2 border-copper-500 bg-linen-100/70 text-left transition';
    } else {
      btn.className = 'kit-pkg-btn p-4 rounded-2xl border border-linen-300 bg-linen-50 hover:border-copper-400 text-left transition';
    }
  });
}

function toggleKitItem(btnEl, itemName) {
  const checkBadge = btnEl.querySelector('.kit-check');

  if (selectedKitItems.has(itemName)) {
    selectedKitItems.delete(itemName);
    btnEl.className = 'kit-item-btn p-3.5 rounded-2xl border border-linen-300 bg-linen-50 hover:border-copper-400 flex items-center justify-between text-left transition';
    if (checkBadge) {
      checkBadge.className = 'kit-check w-6 h-6 rounded-full bg-linen-200 text-espresso-700 text-xs flex items-center justify-center font-bold';
      checkBadge.textContent = '+';
    }
  } else {
    selectedKitItems.add(itemName);
    btnEl.className = 'kit-item-btn selected p-3.5 rounded-2xl border-2 border-copper-500 bg-linen-100/70 flex items-center justify-between text-left transition';
    if (checkBadge) {
      checkBadge.className = 'kit-check w-6 h-6 rounded-full bg-copper-500 text-white text-xs flex items-center justify-center font-bold';
      checkBadge.innerHTML = '&#10003;';
    }
  }

  updateKitSummary();
}

function updateKitSummary() {
  const listEl = document.getElementById('kit-summary-list');
  if (!listEl) return;

  listEl.innerHTML = '';
  if (selectedKitItems.size === 0) {
    const emptyLi = document.createElement('li');
    emptyLi.className = 'text-xs text-linen-300/80 italic';
    emptyLi.textContent = 'Selecione ao menos um item artesanal ao lado para compor sua cesta.';
    listEl.appendChild(emptyLi);
    return;
  }

  selectedKitItems.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'flex items-center gap-2';
    li.innerHTML = `<span class="text-gold-400">&#10003;</span> <span>${item}</span>`;
    listEl.appendChild(li);
  });
}

function sendCustomKitWhatsApp() {
  if (selectedKitItems.size === 0) {
    showToast('Selecione pelo menos um item para montar sua cesta.');
    return;
  }

  const giftNote = (document.getElementById('kit-gift-note')?.value || '').trim();
  const itemsFormatted = Array.from(selectedKitItems).map((item) => `• ${item}`).join('\n');

  let msg = `Olá, Casa do Doce! Gostaria de solicitar um orçamento de *Cesta / Kit Personalizado*:\n\n`;
  msg += `*Apresentação:* ${selectedKitPackaging}\n`;
  msg += `*Itens selecionados:*\n${itemsFormatted}`;

  if (giftNote) {
    msg += `\n\n*Cartão Presente:* "${giftNote}"`;
  }

  openWhatsAppConcierge('Orçamento de Cesta & Kit Personalizado', msg);
}

// 9. Vídeo da Influenciadora (Fundo Silencioso + Modal Completo com Áudio)
function initHeroVideos() {
  const bgVideo = document.getElementById('hero-bg-video');
  const cardVideo = document.getElementById('hero-card-preview-video');

  if (bgVideo) {
    bgVideo.src = CASA_DOCE_CONFIG.heroBgVideoUrl;
    bgVideo.play().catch(() => {});
  }

  if (cardVideo) {
    cardVideo.src = CASA_DOCE_CONFIG.influencerVideoUrl;
    cardVideo.onerror = function () {
      if (cardVideo.src !== CASA_DOCE_CONFIG.influencerFallbackUrl) {
        cardVideo.src = CASA_DOCE_CONFIG.influencerFallbackUrl;
      }
    };
    cardVideo.play().catch(() => {});
  }
}

function openInfluencerVideoModal() {
  const influencerVideoModal = document.getElementById('influencer-video-modal');
  const bgVideo = document.getElementById('hero-bg-video');
  const cardVideo = document.getElementById('hero-card-preview-video');
  const modalVideo = document.getElementById('influencer-modal-video');
  const titleEl = document.getElementById('video-modal-title');
  const subtitleEl = document.getElementById('video-modal-subtitle');

  if (bgVideo) bgVideo.pause();
  if (cardVideo) cardVideo.pause();

  if (titleEl) titleEl.textContent = CASA_DOCE_CONFIG.influencerTitle;
  if (subtitleEl) subtitleEl.textContent = CASA_DOCE_CONFIG.influencerSubtitle;

  if (modalVideo) {
    modalVideo.src = CASA_DOCE_CONFIG.influencerVideoUrl;
    modalVideo.onerror = function () {
      if (modalVideo.src !== CASA_DOCE_CONFIG.influencerFallbackUrl) {
        modalVideo.src = CASA_DOCE_CONFIG.influencerFallbackUrl;
      }
    };
    modalVideo.muted = false;
    modalVideo.currentTime = 0;
    modalVideo.play().catch(() => {});
  }

  if (influencerVideoModal) {
    influencerVideoModal.classList.remove('hidden');
    influencerVideoModal.classList.add('flex');
  }
}

function closeInfluencerVideoModal() {
  const influencerVideoModal = document.getElementById('influencer-video-modal');
  const bgVideo = document.getElementById('hero-bg-video');
  const cardVideo = document.getElementById('hero-card-preview-video');
  const modalVideo = document.getElementById('influencer-modal-video');

  if (modalVideo) {
    modalVideo.pause();
    modalVideo.muted = true;
  }

  if (influencerVideoModal) {
    influencerVideoModal.classList.add('hidden');
    influencerVideoModal.classList.remove('flex');
  }

  if (bgVideo) bgVideo.play().catch(() => {});
  if (cardVideo) cardVideo.play().catch(() => {});
}

// 10. Modal Display QR Code de Balcão (QR Code Real & Escaneável)
let counterQrRendered = false;

function renderCounterQrCode() {
  const qrContainer = document.getElementById('real-counter-qrcode');
  const directLinkEl = document.getElementById('counter-qr-direct-link');
  const targetUrl = CASA_DOCE_CONFIG.googleReviewUrl || CASA_DOCE_CONFIG.googleMapsUrl;

  if (directLinkEl) {
    directLinkEl.href = targetUrl;
  }

  if (!qrContainer || counterQrRendered) return;

  if (typeof QRCode !== 'undefined') {
    qrContainer.innerHTML = '';
    new QRCode(qrContainer, {
      text: targetUrl,
      width: 156,
      height: 156,
      colorDark: '#160B06',
      colorLight: '#FFFFFF',
      correctLevel: QRCode.CorrectLevel.M
    });
    counterQrRendered = true;
  }
}

function openCounterQrModal() {
  const counterQrModal = document.getElementById('counter-qr-modal');
  renderCounterQrCode();
  if (counterQrModal) {
    counterQrModal.classList.remove('hidden');
    counterQrModal.classList.add('flex');
  }
}

function closeCounterQrModal() {
  const counterQrModal = document.getElementById('counter-qr-modal');
  if (counterQrModal) {
    counterQrModal.classList.add('hidden');
    counterQrModal.classList.remove('flex');
  }
}

// 11. Efeitos Sensoriais de Luxo (Mouse Desktop + Deslizar Dedo no Celular + Scroll)
function initLuxuryPointerAndTouchEffects() {
  const interactiveCards = document.querySelectorAll('.luxury-spotlight-card');

  interactiveCards.forEach((card) => {
    const applySpotlightAndTilt = (clientX, clientY, isTouch) => {
      const rect = card.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      card.style.setProperty('--glow-opacity', '1');

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const maxTilt = isTouch ? 2.4 : 3.2;
      const rotateY = ((x - centerX) / centerX) * maxTilt;
      const rotateX = -((y - centerY) / centerY) * maxTilt;

      card.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
    };

    const resetSpotlightAndTilt = () => {
      card.style.setProperty('--glow-opacity', '0');
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    };

    card.addEventListener('mousemove', (e) => {
      applySpotlightAndTilt(e.clientX, e.clientY, false);
    });
    card.addEventListener('mouseleave', resetSpotlightAndTilt);

    card.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) {
        applySpotlightAndTilt(e.touches[0].clientX, e.touches[0].clientY, true);
      }
    }, { passive: true });

    card.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        applySpotlightAndTilt(e.touches[0].clientX, e.touches[0].clientY, true);
      }
    }, { passive: true });

    card.addEventListener('touchend', resetSpotlightAndTilt, { passive: true });
    card.addEventListener('touchcancel', resetSpotlightAndTilt, { passive: true });
  });

  // Brilho radial interativo em TODOS os botões e links de ação (Mouse + Toque)
  const allInteractiveButtons = document.querySelectorAll('button:not(#mobile-menu-btn):not(#floating-wa-btn), a[href^="#"].inline-flex, a[target="_blank"]');
  allInteractiveButtons.forEach((btn) => {
    if (!btn.closest('header nav') && !btn.closest('footer')) {
      btn.classList.add('luxury-action-btn');
    }
    const updateBtnGlow = (clientX, clientY) => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--btn-x', `${clientX - rect.left}px`);
      btn.style.setProperty('--btn-y', `${clientY - rect.top}px`);
      btn.style.setProperty('--btn-glow', '1');
    };
    const clearBtnGlow = () => {
      btn.style.setProperty('--btn-glow', '0');
    };

    btn.addEventListener('mousemove', (e) => updateBtnGlow(e.clientX, e.clientY));
    btn.addEventListener('mouseleave', clearBtnGlow);
    btn.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches[0]) updateBtnGlow(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    btn.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) updateBtnGlow(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    btn.addEventListener('touchend', clearBtnGlow, { passive: true });
  });

  // Barra Dourada de Progresso de Leitura no Topo
  const progressBar = document.getElementById('scroll-progress-bar');
  if (progressBar) {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${progress}%`;
    };
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  // Entrada Suave dos Blocos ao Rolar (com trava de segurança para nunca ficar invisível)
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px 80px 0px' });

    revealEls.forEach((el) => {
      el.classList.add('will-animate');
      observer.observe(el);
    });

    setTimeout(() => {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }, 1000);
  }
}

// 11B. Seletor Interativo "O Ritual da Visita" (3 Momentos na Casa)
const VISIT_MOMENTS_DATA = {
  manha: {
    badge: 'Sábados & Domingos • A partir das 09h',
    title: 'O aroma do café recém-passado encontrando o pão de fermentação natural.',
    story: 'Logo pela manhã, as prateleiras amanhecem fartas: pães de casca dourada e miolo macio, queijos frescos e de cabra prontos para provar, mel puro, geleias brilhantes e o papo leve com quem acordou cedo para preparar cada receita.',
    senses: [
      { label: 'No Paladar', text: 'Pão quente, queijo de cabra e geleia artesanal' },
      { label: 'No Aroma', text: 'Café especial torrado e doces apurando no tacho' },
      { label: 'Na Memória', text: 'Caminhada tranquila pela Praça da Estação' }
    ]
  },
  quinta: {
    badge: 'Quintas-feiras • Das 13h às 22h (Noite Gourmet)',
    title: 'Luzes quentes na Praça da Estação, chopp gelado e charcutaria artesanal.',
    story: 'Ao cair da tarde de quinta, a Vila ganha clima de encontro festivo: chopp artesanal tirado na hora, hambúrgueres e sanduíches autorais, tábuas de defumados, antepastos, conservas picantes e música boa sob o céu da Cidade Poema.',
    senses: [
      { label: 'No Brinde', text: 'Chopp artesanal gelado & licores finos locais' },
      { label: 'Na Mesa', text: 'Hambúrgueres artesanais, charcutaria e antepastos' },
      { label: 'No Clima', text: 'Encontro noturno acolhedor para amigos e casais' }
    ]
  },
  tarde: {
    badge: 'Sextas & Sábados • Tarde de Curadoria',
    title: 'Escolher presentes com história: madeira, costura, velas e doces de tacho.',
    story: 'Ideal para explorar sem pressa cada canto da casa: sentir o perfume das velas e aromas especiais, experimentar travesseiros naturais, admirar esculturas em madeira e montar uma cesta sob medida para levar um pedaço de Santa Rita para casa.',
    senses: [
      { label: 'No Toque', text: 'Peças em marcenaria criativa e costura afetiva' },
      { label: 'No Bem-Estar', text: 'Sabonetes, velas aromáticas e travesseiros naturais' },
      { label: 'No Presente', text: 'Cestas de madeira montadas na hora com cartão' }
    ]
  }
};

function selectVisitMoment(momentKey) {
  const data = VISIT_MOMENTS_DATA[momentKey];
  if (!data) return;

  document.getElementById('moment-badge').textContent = data.badge;
  document.getElementById('moment-title').textContent = data.title;
  document.getElementById('moment-story').textContent = data.story;

  const sensesContainer = document.getElementById('moment-senses');
  if (sensesContainer) {
    sensesContainer.innerHTML = data.senses.map((s) => `
      <div class="rounded-2xl bg-espresso-950/75 border border-gold-400/20 p-4">
        <span class="text-[10px] uppercase tracking-wider text-gold-300 font-bold block">${s.label}</span>
        <span class="text-xs text-linen-100 mt-1 block">${s.text}</span>
      </div>
    `).join('');
  }

  document.querySelectorAll('.moment-tab-btn').forEach((btn) => {
    if (btn.getAttribute('data-moment') === momentKey) {
      btn.className = 'moment-tab-btn px-5 py-2.5 rounded-full text-xs font-semibold bg-copper-500 text-white border border-gold-400/40 transition';
    } else {
      btn.className = 'moment-tab-btn px-5 py-2.5 rounded-full text-xs font-semibold bg-espresso-900 text-linen-200 hover:bg-espresso-800 border border-gold-400/25 transition';
    }
  });
}

// 12. Inicialização Segura no Carregamento da Página
function initCasaDoceApp() {
  initHeroVideos();
  renderCounterQrCode();
  initLuxuryPointerAndTouchEffects();
  updateLiveOpeningStatus();
  setInterval(updateLiveOpeningStatus, 60000);

  const whatsappModal = document.getElementById('whatsapp-modal');
  if (whatsappModal) {
    whatsappModal.addEventListener('click', (e) => {
      if (e.target === whatsappModal) closeWhatsAppModal();
    });
  }

  const influencerVideoModal = document.getElementById('influencer-video-modal');
  if (influencerVideoModal) {
    influencerVideoModal.addEventListener('click', (e) => {
      if (e.target === influencerVideoModal) closeInfluencerVideoModal();
    });
  }

  const counterQrModal = document.getElementById('counter-qr-modal');
  if (counterQrModal) {
    counterQrModal.addEventListener('click', (e) => {
      if (e.target === counterQrModal) closeCounterQrModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeWhatsAppModal();
      closeInfluencerVideoModal();
      closeCounterQrModal();
    }
  });

  try {
    const savedVip = localStorage.getItem('casaDoceVipPassport');
    if (savedVip) {
      const parsedData = JSON.parse(savedVip);
      if (parsedData && parsedData.code) {
        renderVipVoucher(parsedData);
      }
    }
  } catch (err) {
    // Ignora falhas de acesso ao localStorage
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCasaDoceApp);
} else {
  initCasaDoceApp();
}