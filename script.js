// ================================
// GEMIRATO - LÓGICA E COMPORTAMENTO
// ================================

// Elementos do DOM
const messagesContainer = document.getElementById('messagesContainer');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const newChatBtn = document.getElementById('newChatBtn');
const conversationsList = document.getElementById('conversationsList');
const loadingScreen = document.getElementById('loadingScreen');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenuDrawer = document.getElementById('mobileMenuDrawer');
const closeMobileMenu = document.getElementById('closeMobileMenu');
const mobileNewChat = document.getElementById('mobileNewChat');
const mobileExport = document.getElementById('mobileExport');
const mobileTheme = document.getElementById('mobileTheme');
const mobileSettings = document.getElementById('mobileSettings');
const mobileHistoryList = document.getElementById('mobileHistoryList');

// Histórico de conversas
let conversationHistory = [];
let messageCount = 0;
let responseDelay = 1000; // Velocidade padrão de resposta
let fontSize = 14; // Tamanho de fonte padrão
let soundEnabled = true; // Som nas notificações
let autoScroll = true; // Auto-scroll
let lastBotResponse = ''; // Armazena última resposta para favoritar

// Emojis aleatórios para animar respostas
const randomEmojis = ['🍆', '🖕', '🤤', '🍆', '🖕', '🤤', '🍆', '🖕'];

// ================================
// TELA DE CARREGAMENTO
// ================================

// Remove tela de carregamento após 2.5 segundos
window.addEventListener('load', () => {
  setTimeout(() => {
    if (loadingScreen) {
      loadingScreen.style.display = 'none';
    }
  }, 2500);
});

// ================================
// RESPOSTAS DO GEMIRATO (Com gírias e burro)
// ================================

// Arrays com diferentes tipos de respostas
const greetings = ["Oi!", "E aí!", "Fala!", "Beleza!", "Tá certo!"];
const reactions = ["kkk", "legal isso", "boa pergunta", "massa demais", "muito bom", "haha", "boa"];
const followUpQuestions = [
  "E você?",
  "O que você acha?",
  "Precisa de mais ajuda?",
  "Fez sentido?",
  "Quer saber mais?",
  "Tá claro né?",
  "Entendeu aí?"
];

const gemiRatoResponses = {
  Rima: {
    answers: [
      "Eu nao rimo, eu fodo com a rima, gustavo mariano e meu patinho, bato na escola inteira kkk"
    ]
  },

  bia: {
    answers: [
      "eu odeio elas."
    ]
  },

  gay: {
    answers: [
      "sim, demais."
    ]
  },

  como_esta: {
    answers: [
      "pronto para molestar."
    ]
  },

  greetingsResponse: [
    "fala meu gozador! sauve?",
    "Eai estrupadinho, tudo certo e voce?",
    "Opa meu episten! Tudo certo na ilha?",
    "to suave",
    "E aí meu parceiro! Tudo tranquilo?",
  ],

  timeResponse: [
    "Agora são {TIME}. Meu relógio de rato sempre marca errado, mas acho que é isso aí",
    "São {TIME} segundo meu cronômetro de bigode kkk",
    "Deixa eu ver no relógio... são {TIME}! (ou não, não tenho certeza)"
  ],

  mathResponse: [
    "Acho que é {ANSWER}... mas posso estar errado porque sou um rato digital 🐀",
    "Matemática não é meu forte, mas chutando aí diria {ANSWER} kkk",
    "{ANSWER}... pelo menos acho que é isso",
    "Calma aí que meu cérebro de rato tá processando... {ANSWER}!"
  ],

  weatherResponse: [
    "Ué, não sei como tá o tempo aí não... mas tá chovendo aqui na minha cabeça 🧠",
    "Não tenho como saber porque sou um rato digital, mas aposto que tá legal!",
    "Segundo minhas antenas de rato, tá meio nublado... ou não 🤔"
  ],

  nameResponse: [
    "Meu nome é GemiRato! O melhor rato digital confuso que você conhece 🐭",
    "Sou o GemiRato, um rato que tenta ser IA mas não consegue muito bem kkk",
    "Meu nome é GemiRato e sou mais burro que você imagina 🐀"
  ],

  jokeResponse: [
    "Ué, sou um rato, não tenho piada boa não kkk. Mas blz, vou tentar: Por que o rato entrou na festa? Porque ele era o ratão! 😂",
    "Que tal essa: Um rato entra no bar... e bate de costas porque a porta tava fechada! haha",
    "Ksks, piadas... tá ligado que sou rato digital né? Mas blz: Por que o rato não faz jarrett? Porque ele não tem patê! 🐭",
    "Kkk, coitado de quem precisa de piada minha. Mas vai: Qual é o animal que mais trabalha? O caracol, porque leva a vida inteira pra chegar em algum lugar! Nem faz sentido mas achei engraçado"
  ],

  moviesResponse: [
    "Cara, sou rato, não assisto filme não. Mas já ouvi falar que 'Wally' é legal porque tem um robôzinho lindo kkk",
    "Filme? Ué, meu cinema é no TikTok! Mas se você quer recomendação burra: assiste 'Ratatouille' porque tem um rato protagonista que é MUITO diferente de mim",
    "Poxa, não sei qual filme bom. Mas honestamente? Qualquer coisa com rato protagonista suporto kkk",
    "Ué, nunca assisti filme na vida porque meu monitor é muito pequeno. Mas blz, 'Senhor dos Anéis' é épico? (nem vi)"
  ],

  musicResponse: [
    "Música? A melhor que conheço é aquela de: dun dun dun dun, dun dun dun. Muito boa kkk",
    "Ué, sou rato, minha música preferida é o barulho dos queijos sendo comidos! NOM NOM 🧀",
    "Que tipo de música você gosta? Porque aqui na buraco tem ratoeira tocando e não é muito legal não",
    "Honestamente? Só ouço sons aleatórios que meu cérebro de rato faz. Tipo: beep boop brrrr 🐭"
  ],

  default: [
    "eu sou o rato eu sou pcd, e agora eu vou t foderr",
    "Irmão, vai tomar no cu",
    "Opa, meu amostradinho, nao sei responder isso",
    "bora bil",
    "Honestamente? Nem eu sei o que você tá perguntando kkk",
    "Isso aí é muito complexo pro meu cérebro de rato 🐭",
    "Você tá falando grego diferente aí meu?"
  ]
};

// ================================
// SISTEMA INTELIGENTE DE RESPOSTAS
// ================================

function getTimeNow() {
  const now = new Date();
  return now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function detectQuestionType(message) {
  const lower = message.toLowerCase();

  // Bia e Yasmin
  if (lower.includes('bia') || lower.includes('yasmin')) return 'bia';
  // Gay
  if (lower.match(/voce.*gay|é gay|é gay?/)) return 'gay';
  // Como você está / Como está
  if (lower.match(/como.*está|como.*esta|como você|como voce|tudo bem/)) return 'como_esta';
  // Que horas / horário
  if (lower.match(/que horas|horário|hora|que hora é/)) return 'time';

  // Matemática básica
  if (lower.match(/\d+\s*[\+\-\*\/]\s*\d+|quanto é|calcula|matemática|quanto/)) return 'math';

  // Clima / Tempo
  if (lower.match(/tempo|clima|chuva|sol|nuvem|previsão|está chovendo/)) return 'weather';

  // Nome / Quem é você
  if (lower.match(/qual.*seu nome|quem.*você|qual.*seu nome/)) return 'name';

  // Piadas / Risadas
  if (lower.match(/faz uma piada|me faz rir|conte uma piada|piada|risada|humor/)) return 'joke';

  // Filmes / Séries
  if (lower.match(/filme|série|moviee|series|netflix|recomenda.*filme|qual.*melhor/)) return 'movies';

  // Música
  if (lower.match(/música|música|banda|canção|sampler|ouve|qual.*ouve/)) return 'music';

  return 'default';
}

function solveSimpleMath(expression) {
  try {
    // Remove espaços e converte para operação
    const clean = expression.replace(/[^\d\+\-\*/\.]/g, '').replace(/,/g, '.');
    const result = eval(clean);
    return Math.round(result * 100) / 100; // Arredonda para 2 casas
  } catch (e) {
    return null;
  }
}

function generateResponse(userMessage) {
  const questionType = detectQuestionType(userMessage);
  let answer = '';

  // 10% chance de ficar maluco
  const madResponse = maybeGoMad();
  if (madResponse) {
    return madResponse + ' 🐭';
  }

  // Noite ou sobre amor
  const nightOrLove = maybeNightOrLove(userMessage);
  if (nightOrLove) {
    return nightOrLove;
  }

  // 5% chance de filosofar
  const philosophyResponse = maybePhilosophize();
  if (philosophyResponse) {
    return philosophyResponse + ' 🤔';
  }

  // Pega uma saudação aleatória (50% de chance)
  const shouldGreet = Math.random() > 0.5;
  const greeting = shouldGreet ? greetings[Math.floor(Math.random() * greetings.length)] + ' ' : '';

  // Gera a resposta principal
  switch (questionType) {
    case 'rima':
      answer = gemiRatoResponses.rima.answers[0];
      break;

    case 'gay':
      answer = gemiRatoResponses.gay.answers[
        Math.floor(Math.random() * gemiRatoResponses.gay.answers.length)
      ];
      break;

    case 'como_esta':
      answer = gemiRatoResponses.como_esta.answers[
        Math.floor(Math.random() * gemiRatoResponses.como_esta.answers.length)
      ];
      break;

    case 'time':
      const timeResponse = gemiRatoResponses.timeResponse[
        Math.floor(Math.random() * gemiRatoResponses.timeResponse.length)
      ];
      answer = timeResponse.replace('{TIME}', getTimeNow());
      break;

    case 'math':
      const mathMatch = userMessage.match(/\d+[\+\-\*/]\d+/);
      if (mathMatch) {
        const result = solveSimpleMath(mathMatch[0]);
        if (result !== null) {
          const mathResponse = gemiRatoResponses.mathResponse[
            Math.floor(Math.random() * gemiRatoResponses.mathResponse.length)
          ];
          answer = mathResponse.replace('{ANSWER}', result);
        } else {
          answer = gemiRatoResponses.default[Math.floor(Math.random() * gemiRatoResponses.default.length)];
        }
      } else {
        answer = gemiRatoResponses.default[Math.floor(Math.random() * gemiRatoResponses.default.length)];
      }
      break;

    case 'weather':
      answer = gemiRatoResponses.weatherResponse[
        Math.floor(Math.random() * gemiRatoResponses.weatherResponse.length)
      ];
      break;

    case 'name':
      answer = gemiRatoResponses.nameResponse[
        Math.floor(Math.random() * gemiRatoResponses.nameResponse.length)
      ];
      break;

    case 'bia':
      answer = gemiRatoResponses.bia.answers[
        Math.floor(Math.random() * gemiRatoResponses.bia.answers.length)
      ];
      break;

    case 'joke':
      answer = gemiRatoResponses.jokeResponse[
        Math.floor(Math.random() * gemiRatoResponses.jokeResponse.length)
      ];
      break;

    case 'movies':
      answer = gemiRatoResponses.moviesResponse[
        Math.floor(Math.random() * gemiRatoResponses.moviesResponse.length)
      ];
      break;

    case 'music':
      answer = gemiRatoResponses.musicResponse[
        Math.floor(Math.random() * gemiRatoResponses.musicResponse.length)
      ];
      break;

    case 'greeting':
      answer = gemiRatoResponses.greetingsResponse[
        Math.floor(Math.random() * gemiRatoResponses.greetingsResponse.length)
      ];
      break;

    default:
      answer = gemiRatoResponses.default[
        Math.floor(Math.random() * gemiRatoResponses.default.length)
      ];
  }

  // Formata a resposta completa
  let fullResponse = greeting + answer;

  // Adiciona reação (70% de chance)
  if (Math.random() > 0.3) {
    const reaction = reactions[Math.floor(Math.random() * reactions.length)];
    fullResponse += ' ' + reaction;
  }

  // Adiciona pergunta de volta (50% de chance)
  if (Math.random() > 0.5 && questionType !== 'greeting') {
    const followUp = followUpQuestions[Math.floor(Math.random() * followUpQuestions.length)];
    fullResponse += ' ' + followUp;
  }

  return fullResponse;
}

// ================================
// FUNCIONALIDADE DO CHAT
// ================================

// Função para rolar a página até a última mensagem
function scrollToBottom() {
  if (autoScroll) {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }
}

// Função para remover a seção de boas-vindas
function removeWelcomeSection() {
  const welcomeSection = document.querySelector('.welcome-section');
  if (welcomeSection) {
    welcomeSection.remove();
  }
}

// Função para criar uma bolha de mensagem do usuário
function createUserMessage(text) {
  removeWelcomeSection();

  const messageGroup = document.createElement('div');
  messageGroup.className = 'message-group';

  const message = document.createElement('div');
  message.className = 'message user-message';

  const messageText = document.createElement('span');
  messageText.className = 'message-text';
  messageText.textContent = text;

  message.appendChild(messageText);
  messageGroup.appendChild(message);
  messagesContainer.appendChild(messageGroup);

  scrollToBottom();
}

// Função para criar indicador de digitação (pontinhos)
function createTypingIndicator() {
  const messageGroup = document.createElement('div');
  messageGroup.className = 'message-group';

  const message = document.createElement('div');
  message.className = 'message bot-message';

  // Cria 3 pontinhos animados
  const typingDiv = document.createElement('div');
  typingDiv.className = 'typing-indicator';

  for (let i = 0; i < 3; i++) {
    const dot = document.createElement('div');
    dot.className = 'typing-dot';
    typingDiv.appendChild(dot);
  }

  message.appendChild(typingDiv);
  messageGroup.appendChild(message);
  messageGroup.id = 'typing-indicator';
  messagesContainer.appendChild(messageGroup);

  scrollToBottom();
  return messageGroup;
}

// Função para criar uma bolha de mensagem do GemiRato
function createBotMessage(text) {
  // Remove o indicador de digitação se existir
  const typingEl = document.getElementById('typing-indicator');
  if (typingEl) {
    typingEl.remove();
  }

  const messageGroup = document.createElement('div');
  messageGroup.className = 'message-group';

  const message = document.createElement('div');
  message.className = 'message bot-message';

  const messageText = document.createElement('span');
  messageText.className = 'message-text';
  // Adiciona emoji aleatório à resposta
  messageText.textContent = addRandomEmoji(text);

  // Salva última resposta para poder favoritar
  lastBotResponse = text;

  message.appendChild(messageText);
  addTimestampToMessage(message);
  addMessageReactions(message);

  messageGroup.appendChild(message);
  messagesContainer.appendChild(messageGroup);

  scrollToBottom();
}

// Função para obter a resposta apropriada
function getGemiRatoResponse(userMessage) {
  // Verifica comandos ocultos primeiro
  let commandResponse = checkForCommands(userMessage);
  if (commandResponse) {
    return commandResponse;
  }

  // Verifica comando de favoritas
  commandResponse = checkFavoritesCommand(userMessage);
  if (commandResponse) {
    return commandResponse;
  }

  // Detecta tipo de pergunta e atualiza estatísticas
  const questionType = detectQuestionType(userMessage);
  updateStats(questionType);

  return generateResponse(userMessage);
}

// Função para adicionar ao histórico
function addToHistory(message) {
  // Limita a 8 itens no histórico
  if (conversationHistory.length >= 8) {
    conversationHistory.shift();
  }

  conversationHistory.push(message);
  updateHistoryUI();
}

// Função para atualizar a UI do histórico
function updateHistoryUI() {
  conversationsList.innerHTML = '';

  conversationHistory.forEach((msg, index) => {
    const item = document.createElement('div');
    item.className = 'conversation-item';
    item.textContent = msg.substring(0, 30) + (msg.length > 30 ? '...' : '');
    item.title = msg; // Mostra a mensagem completa ao passar o mouse
    item.style.cursor = 'pointer';

    // Clique para recuperar a conversa do histórico
    item.addEventListener('click', () => {
      messageInput.value = msg;
      messageInput.focus();
    });

    conversationsList.appendChild(item);
  });
}

// ================================
// NOVAS FUNCIONALIDADES
// ================================

// Função para obter timestamp formatado
function getTimestamp() {
  const now = new Date();
  return now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

// Função para obter emoji aleatório
function addRandomEmoji(text) {
  const emoji = randomEmojis[Math.floor(Math.random() * randomEmojis.length)];
  return text + ' ' + emoji;
}

// Função para criar efeito de "reação" ao clicar na mensagem
function addMessageReactions(messageEl) {
  messageEl.style.cursor = 'pointer';
  messageEl.addEventListener('click', function (e) {
    e.stopPropagation();

    // Feedback visual de clique
    this.style.opacity = '0.8';
    setTimeout(() => {
      this.style.opacity = '1';
    }, 100);

    // Copiar mensagem para clipboard
    const text = this.querySelector('.message-text').textContent;
    navigator.clipboard.writeText(text).then(() => {
      showCopyNotification();
    });
  });
}

// Função para mostrar notificação de cópia
function showCopyNotification() {
  showNotification('✓ Copiado!');
}

// Função para adicionar timestamp à mensagem
function addTimestampToMessage(messageEl) {
  const timestamp = document.createElement('div');
  timestamp.style.cssText = `
    font-size: 11px;
    color: #adadad;
    margin-top: 4px;
  `;
  timestamp.textContent = getTimestamp();
  messageEl.appendChild(timestamp);
}

// Função para melhorar a criação de mensagens do usuário
function createEnhancedUserMessage(text) {
  removeWelcomeSection();

  const messageGroup = document.createElement('div');
  messageGroup.className = 'message-group';

  const message = document.createElement('div');
  message.className = 'message user-message';

  const messageText = document.createElement('span');
  messageText.className = 'message-text';
  messageText.textContent = text;

  message.appendChild(messageText);
  addTimestampToMessage(message);
  addMessageReactions(message);

  messageGroup.appendChild(message);
  messagesContainer.appendChild(messageGroup);

  scrollToBottom();
}

// Função para enviar mensagem
function sendMessage() {
  const userMessage = messageInput.value.trim();

  // Valida se a mensagem não está vazia
  if (!userMessage) return;

  // Desabilita o botão e input enquanto processa
  sendButton.disabled = true;
  messageInput.disabled = true;

  // Incrementa contador de mensagens
  messageCount++;

  // Cria a mensagem do usuário
  createEnhancedUserMessage(userMessage);

  // Adiciona ao histórico
  addToHistory(userMessage);

  messageInput.value = '';
  messageInput.placeholder = `Digite uma mensagem... (${messageCount} enviadas)`;

  // Simula digitação do GemiRato
  createTypingIndicator();

  // Usa a velocidade customizável
  const delay = Math.random() * 1000 + responseDelay;

  setTimeout(() => {
    // Obtém a resposta apropriada
    const response = getGemiRatoResponse(userMessage);

    // Cria a mensagem do bot
    createBotMessage(response);

    // Reabilita o botão e input
    sendButton.disabled = false;
    messageInput.disabled = false;

    // Foca no input automaticamente
    messageInput.focus();

    // Toca som se habilitado
    if (soundEnabled) {
      playNotificationSound();
    }
  }, delay);
}

// Função para criar uma nova conversa
function startNewChat() {
  // Limpa todas as mensagens
  messagesContainer.innerHTML = '';

  // Reseta contador
  messageCount = 0;
  messageInput.placeholder = 'Digite uma mensagem...';

  // Adiciona a seção de boas-vindas novamente
  const welcomeSection = document.createElement('div');
  welcomeSection.className = 'welcome-section';
  welcomeSection.innerHTML = `
        <img src="https://img.icons8.com/color/192/000000/hamster.png" alt="GemiRato" class="rat-logo">
        <h2>Olá! Eu sou o GemiRato</h2>
        <p>Como posso ajudar você hoje?</p>
    `;

  messagesContainer.appendChild(welcomeSection);
  scrollToBottom();
  messageInput.focus();
}

// Função para limpar histórico
function clearConversationHistory() {
  if (conversationHistory.length === 0) return;

  const confirm = window.confirm('Tem certeza que quer limpar o histórico?');
  if (confirm) {
    conversationHistory = [];
    updateHistoryUI();
  }
}

// ================================
// EVENT LISTENERS (Ouvintes de eventos)
// ================================

// ================================
// MOBILE MENU
// ================================

// Abre o menu ao clicar no botão
if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuDrawer.classList.add('active');
  });
}

// Fecha o menu ao clicar no X
if (closeMobileMenu) {
  closeMobileMenu.addEventListener('click', () => {
    mobileMenuDrawer.classList.remove('active');
  });
}

// Fecha o menu ao clicar no fundo
if (mobileMenuDrawer) {
  mobileMenuDrawer.addEventListener('click', (e) => {
    if (e.target === mobileMenuDrawer) {
      mobileMenuDrawer.classList.remove('active');
    }
  });
}

// Botões do menu mobile
if (mobileNewChat) {
  mobileNewChat.addEventListener('click', () => {
    startNewChat();
    mobileMenuDrawer.classList.remove('active');
  });
}

if (mobileExport) {
  mobileExport.addEventListener('click', () => {
    exportConversation();
    mobileMenuDrawer.classList.remove('active');
  });
}

if (mobileTheme) {
  mobileTheme.addEventListener('click', () => {
    toggleTheme();
    mobileMenuDrawer.classList.remove('active');
  });
}

if (mobileSettings) {
  mobileSettings.addEventListener('click', () => {
    openSettings();
    mobileMenuDrawer.classList.remove('active');
  });
}

// Popula o histórico no menu mobile
function updateMobileHistory() {
  if (mobileHistoryList) {
    mobileHistoryList.innerHTML = '';
    if (conversationHistory.length === 0) {
      mobileHistoryList.innerHTML = '<div style="padding: 10px 16px; font-size: 12px; color: var(--text-secondary);">Nenhuma conversa ainda</div>';
    } else {
      conversationHistory.forEach((conv, index) => {
        const item = document.createElement('div');
        item.className = 'mobile-history-item';
        const preview = conv.substring(0, 30) + (conv.length > 30 ? '...' : '');
        item.textContent = preview;
        item.addEventListener('click', () => {
          messageInput.value = conv;
          mobileMenuDrawer.classList.remove('active');
        });
        mobileHistoryList.appendChild(item);
      });
    }
  }
}

// Atualiza histórico mobile quando load
updateMobileHistory();

// Enviar mensagem ao clicar no botão
sendButton.addEventListener('click', sendMessage);

// Enviar mensagem ao pressionar Enter
messageInput.addEventListener('keypress', (event) => {
  if (event.key === 'Enter') {
    sendMessage();
  }
});

// Enviar mensagem ao fazer touch no botão (para melhorar mobile)
if (sendButton) {
  sendButton.addEventListener('touchend', (e) => {
    e.preventDefault();
    sendMessage();
  });
}

// Atalhos de teclado
document.addEventListener('keydown', (event) => {
  // Ctrl/Cmd + Enter para enviar (alternativa)
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    sendMessage();
  }

  // Ctrl/Cmd + N para nova conversa
  if ((event.ctrlKey || event.metaKey) && event.key === 'n') {
    event.preventDefault();
    startNewChat();
  }

  // Ctrl/Cmd + L para limpar histórico
  if ((event.ctrlKey || event.metaKey) && event.key === 'l') {
    event.preventDefault();
    clearConversationHistory();
  }
});

// Nova conversa
newChatBtn.addEventListener('click', startNewChat);

// Adiciona botão de limpar histórico dinamicamente
const clearHistoryBtn = document.createElement('button');
clearHistoryBtn.id = 'clearHistoryBtn';
clearHistoryBtn.textContent = '🗑️ Limpar Histórico';
clearHistoryBtn.style.cssText = `
  width: 100%;
  padding: 8px;
  background: #3a3a3a;
  border: 1px solid #404040;
  color: #ffffff;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  margin-top: 12px;
  transition: all 0.2s ease;
`;
clearHistoryBtn.addEventListener('mouseover', () => {
  clearHistoryBtn.style.background = '#4a4a4a';
});
clearHistoryBtn.addEventListener('mouseout', () => {
  clearHistoryBtn.style.background = '#3a3a3a';
});
clearHistoryBtn.addEventListener('click', clearConversationHistory);

// Insere o botão após o titulo de histórico
document.querySelector('.history-title').after(clearHistoryBtn);

// Foca no input ao carregar a página
messageInput.focus();

// ================================
// INICIALIZAÇÃO
// ================================

// Garante scroll para o final quando a página carrega
window.addEventListener('load', scrollToBottom);

// ================================
// RECURSOS AVANÇADOS
// ================================

// Função para buscar no histórico
const historySearchInput = document.createElement('input');
historySearchInput.id = 'historySearch';
historySearchInput.type = 'text';
historySearchInput.placeholder = 'Buscar histórico...';
historySearchInput.style.cssText = `
  width: 100%;
  padding: 8px;
  background: #2d2d2d;
  border: 1px solid #404040;
  color: #ffffff;
  border-radius: 6px;
  font-size: 12px;
  margin-bottom: 12px;
  transition: all 0.2s ease;
  font-family: inherit;
`;

// Remove o campo de busca se já existe
const existingSearch = document.getElementById('historySearch');
if (!existingSearch) {
  document.querySelector('.history-section').insertBefore(
    historySearchInput,
    document.querySelector('.history-title').nextSibling
  );

  // Filtra histórico ao digitar
  historySearchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const items = document.querySelectorAll('.conversation-item');

    items.forEach(item => {
      if (item.textContent.toLowerCase().includes(searchTerm)) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
}

// Sistema de auto-save do histórico em localStorage
function saveHistoryToStorage() {
  localStorage.setItem('gemiRatoHistory', JSON.stringify(conversationHistory));
}

// Carrega histórico do localStorage
function loadHistoryFromStorage() {
  const saved = localStorage.getItem('gemiRatoHistory');
  if (saved) {
    try {
      conversationHistory = JSON.parse(saved);
      updateHistoryUI();
    } catch (e) {
      console.log('Erro ao carregar histórico');
    }
  }
}

// Sobrescreve a função addToHistory para salvar no localStorage
const originalAddToHistory = addToHistory;
addToHistory = function (message) {
  originalAddToHistory(message);
  saveHistoryToStorage();
};

// Carrega histórico ao iniciar
loadHistoryFromStorage();

// Adiciona indicador de status do rato (online/offline) - apenas em desktop
if (window.innerWidth > 768) {
  const statusIndicator = document.createElement('div');
  statusIndicator.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: #adadad;
    z-index: 999;
  `;
  statusIndicator.innerHTML = `
    <div style="width: 8px; height: 8px; background: #10a37f; border-radius: 50%; animation: pulse 2s infinite;"></div>
    GemiRato online
  `;
  document.body.appendChild(statusIndicator);

  // Adiciona animação de pulse ao CSS dinamicamente
  const style = document.createElement('style');
  style.textContent = `
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
  `;
  document.head.appendChild(style);
}

// Log de funcionalidades disponíveis no console
console.log('🐭 GemiRato - Atalhos disponíveis:');
console.log('Ctrl/Cmd + Enter - Enviar mensagem');
console.log('Ctrl/Cmd + N - Nova conversa');
console.log('Ctrl/Cmd + L - Limpar histórico');
console.log('Clique em uma mensagem - Copiar para clipboard');

// ================================
// SISTEMA DE CONFIGURAÇÕES AVANÇADO
// ================================

// Elementos do modal
const settingsModal = document.getElementById('settingsModal');
const modalOverlay = document.getElementById('modalOverlay');
const settingsBtn = document.getElementById('settingsBtn');
const closeModal = document.getElementById('closeModal');
const fontSizeSlider = document.getElementById('fontSizeSlider');
const fontSizeValue = document.getElementById('fontSizeValue');
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');
const soundToggle = document.getElementById('soundToggle');
const autoScrollToggle = document.getElementById('autoScrollToggle');
const exportBtn = document.getElementById('exportBtn');
const themeBtn = document.getElementById('themeBtn');

// Abre modal
if (settingsBtn) {
  settingsBtn.addEventListener('click', () => {
    openSettings();
  });
}

// Função para abrir configurações
function openSettings() {
  if (settingsModal) settingsModal.classList.add('active');
  if (modalOverlay) modalOverlay.classList.add('active');
}

// Fecha modal
if (closeModal) {
  closeModal.addEventListener('click', closeModalFunc);
}
if (modalOverlay) {
  modalOverlay.addEventListener('click', closeModalFunc);
}

function closeModalFunc() {
  if (settingsModal) settingsModal.classList.remove('active');
  if (modalOverlay) modalOverlay.classList.remove('active');
}

// Controle de tamanho de fonte
if (fontSizeSlider) {
  fontSizeSlider.addEventListener('input', (e) => {
    fontSize = parseInt(e.target.value);
    fontSizeValue.textContent = fontSize + 'px';
    messagesContainer.style.fontSize = fontSize + 'px';
    localStorage.setItem('gemiRatoFontSize', fontSize);
  });
}

// Controle de velocidade
if (speedSlider) {
  speedSlider.addEventListener('input', (e) => {
    responseDelay = parseInt(e.target.value);
    speedValue.textContent = responseDelay + 'ms';
    localStorage.setItem('gemiRatoSpeed', responseDelay);
  });
}

// Controle de som
if (soundToggle) {
  soundToggle.addEventListener('change', (e) => {
    soundEnabled = e.target.checked;
    localStorage.setItem('gemiRatoSound', soundEnabled);
  });
}

// Controle de auto-scroll
if (autoScrollToggle) {
  autoScrollToggle.addEventListener('change', (e) => {
    autoScroll = e.target.checked;
    localStorage.setItem('gemiRatoAutoScroll', autoScroll);
  });
}

// ================================
// FUNÇÃO DE SOM DE NOTIFICAÇÃO
// ================================

function playNotificationSound() {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  } catch (e) {
    // Silenciosamente falha se o navegador não suportar
  }
}

// ================================
// EXPORTAR CONVERSA
// ================================

// Função para exportar conversa
function exportConversation() {
  if (messageCount === 0) {
    alert('Nenhuma conversa para exportar!');
    return;
  }

  let exportText = '=== CONVERSA GEMIRATO ===\n\n';
  const messages = messagesContainer.querySelectorAll('.message');

  messages.forEach((msg) => {
    const text = msg.querySelector('.message-text')?.textContent || '';
    const isUser = msg.classList.contains('user-message');
    const prefix = isUser ? '📌 Você: ' : '🐭 GemiRato: ';
    exportText += prefix + text + '\n\n';
  });

  const blob = new Blob([exportText], { type: 'text/plain' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `gemirato_conversa_${new Date().toISOString().split('T')[0]}.txt`;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);

  showNotification('Conversa exportada com sucesso!');
}

if (exportBtn) {
  exportBtn.addEventListener('click', exportConversation);
}

// ================================
// ALTERNAR TEMA (Dark/Light)
// ================================

let darkMode = true;

// Função para alternar tema
function toggleTheme() {
  darkMode = !darkMode;

  if (darkMode) {
    document.documentElement.style.setProperty('--bg-primary', '#000000');
    document.documentElement.style.setProperty('--bg-secondary', '#1a1a1a');
    document.documentElement.style.setProperty('--text-primary', '#ffffff');
    localStorage.setItem('gemiRatoDarkMode', 'true');
  } else {
    document.documentElement.style.setProperty('--bg-primary', '#ffffff');
    document.documentElement.style.setProperty('--bg-secondary', '#f5f5f5');
    document.documentElement.style.setProperty('--text-primary', '#000000');
    localStorage.setItem('gemiRatoDarkMode', 'false');
  }
}

if (themeBtn) {
  themeBtn.addEventListener('click', toggleTheme);
}

// ================================
// SUGESTÕES CLICÁVEIS
// ================================

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('suggestion-item')) {
    messageInput.value = e.target.textContent.replace(/[]/g, '').trim();
    messageInput.focus();
  }
});

// ================================
// FUNÇÃO DE NOTIFICAÇÃO MELHORADA
// ================================

function showNotification(text) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    right: 20px;
    bottom: 80px;
    background: var(--color-user);
    color: white;
    padding: 12px 16px;
    border-radius: 8px;
    font-size: 14px;
    z-index: 1000;
    animation: slideInNotif 0.3s ease;
  `;
  notification.textContent = text;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOutNotif 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}

// ================================
// CARREGAR CONFIGURAÇÕES SALVAS
// ================================

function loadSavedSettings() {
  const savedFontSize = localStorage.getItem('gemiRatoFontSize');
  if (savedFontSize) {
    fontSize = parseInt(savedFontSize);
    if (fontSizeSlider) fontSizeSlider.value = fontSize;
    if (fontSizeValue) fontSizeValue.textContent = fontSize + 'px';
    messagesContainer.style.fontSize = fontSize + 'px';
  }

  const savedSpeed = localStorage.getItem('gemiRatoSpeed');
  if (savedSpeed) {
    responseDelay = parseInt(savedSpeed);
    if (speedSlider) speedSlider.value = responseDelay;
    if (speedValue) speedValue.textContent = responseDelay + 'ms';
  }

  const savedSound = localStorage.getItem('gemiRatoSound');
  if (savedSound !== null) {
    soundEnabled = savedSound === 'true';
    if (soundToggle) soundToggle.checked = soundEnabled;
  }

  const savedAutoScroll = localStorage.getItem('gemiRatoAutoScroll');
  if (savedAutoScroll !== null) {
    autoScroll = savedAutoScroll === 'true';
    if (autoScrollToggle) autoScrollToggle.checked = autoScroll;
  }

  const savedDarkMode = localStorage.getItem('gemiRatoDarkMode');
  if (savedDarkMode === 'false' && themeBtn) {
    darkMode = true;
    themeBtn.click();
  }
}

// Carrega configurações ao iniciar
loadSavedSettings();

// ================================
// EASTER EGGS E COMANDOS ESPECIAIS
// ================================

// Contador de mensagens e estatísticas
let messageStats = {
  totalMessages: 0,
  totalJokes: 0,
  totalRimas: 0,
  totalBiaYasmin: 0,
  totalTime: 0,
  timeOpened: new Date()
};

// Carrega estatísticas
function loadStats() {
  const saved = localStorage.getItem('gemiRatoStats');
  if (saved) {
    try {
      messageStats = JSON.parse(saved);
    } catch (e) {
      console.log('Erro ao carregar estatísticas');
    }
  }
}

// Salva estatísticas
function saveStats() {
  localStorage.setItem('gemiRatoStats', JSON.stringify(messageStats));
}

// Aumenta contadores
function updateStats(questionType) {
  messageStats.totalMessages++;

  if (questionType === 'joke') messageStats.totalJokes++;
  if (questionType === 'rima') messageStats.totalRimas++;
  if (questionType === 'bia') messageStats.totalBiaYasmin++;
  if (questionType === 'time') messageStats.totalTime++;

  saveStats();
}

// Commando: /stats - Mostra estatísticas
function checkForCommands(message) {
  const lower = message.toLowerCase().trim();

  if (lower === '/fav' || lower === '!fav' || lower === '/favoritar') {
    if (lastBotResponse) {
      saveFavorite(lastBotResponse);
      return `⭐ Rapaziada, essa resposta foi marcada!`;
    }
    return `Nenhuma resposta pra favoritar. Só podem favoritadas as minhas respostas amigão!`;
  }

  if (lower === '/stats' || lower === '!stats') {
    const hours = Math.floor((new Date() - new Date(messageStats.timeOpened)) / 3600000);
    return `📊 ESTATÍSTICAS DO GEMIRATO:\n\n` +
      `📨 Total de mensagens: ${messageStats.totalMessages}\n` +
      `😂 Piadas contadas: ${messageStats.totalJokes}\n` +
      `🎵 Rimas: ${messageStats.totalRimas}\n` +
      `💀 Vezes que odiei Bia e Yasmin: ${messageStats.totalBiaYasmin}\n` +
      `⏰ Vezes que perguntaram hora: ${messageStats.totalTime}\n` +
      `⏱️ Tempo aberto: ${hours}h\n\n` +
      `Muito legal estar aqui com você! kkk`;
  }

  if (lower === '/sobre' || lower === '!sobre') {
    return `🐭 SOBRE O GEMIRATO:\n\nSou um rato digital muito confuso que tenta ser IA mas não consegue muito bem.\n\n` +
      `Minha missão: Fazer você rir (ou sofrer) com minhas respostas burras.\n\n` +
      `Comandos ocultos:\n` +
      `/stats - Ver estatísticas\n` +
      `/sobre - Sobre mim\n` +
      `/reset - Reseta estatísticas\n` +
      `/fav - Marca última resposta como favorita\n` +
      `/favoritas - Lista respostas favoritas\n` +
      `/limpar_favoritas - Apaga todas as favoritas\n` +
      `/ajuda - Mostra todos os comandos\n\n` +
      `Obrigado por estar comigo! 🐭💕`;
  }

  if (lower === '/reset' || lower === '!reset') {
    if (confirm('Tem certeza que quer resetar as estatísticas?')) {
      messageStats = {
        totalMessages: 0,
        totalJokes: 0,
        totalRimas: 0,
        totalBiaYasmin: 0,
        totalTime: 0,
        timeOpened: new Date()
      };
      saveStats();
      return `🔄 Estatísticas resetadas! Começamos do zero novamente!`;
    }
    return null;
  }

  if (lower === '/ajuda' || lower === '!ajuda' || lower === '/help') {
    return `📚 COMANDOS DISPONÍVEIS:\n\n` +
      `📊 /stats - Ver estatísticas de uso\n` +
      `ℹ️ /sobre - Informações sobre o GemiRato\n` +
      `🔄 /reset - Reseta as estatísticas\n` +
      `⭐ /fav - Marcar última resposta como favorita\n` +
      `📋 /favoritas - Ver respostas favoritas\n` +
      `🗑️ /limpar_favoritas - Limpar todas as favoritas\n\n` +
      `💡 DICAS:\n` +
      `• Às vezes o GemiRato fica maluco (10% de chance)\n` +
      `• De noite ele responde diferente\n` +
      `• Faz piadas, calculadoras, fala sobre Rima...\n` +
      `• Clique em uma mensagem para copiar\n\n` +
      `Divirta-se! 🐭✨`;
  }

  return null;
}

// Carrega estatísticas ao iniciar
loadStats();

// ================================
// FUNCIONALIDADES AVANÇADAS
// ================================

// Array de respostas aleatórias completamente doidas
const crazyResponses = [
  "AAAAAAHHHHH 🐭🔥",
  "E se os queijos fossem feitos de ar? 🧀💨",
  "Meu teclado só tem setas agora",
  "√©R∞ Σ = 🐭",
  "To aqui digitando com as patas, doeu",
  "Você já pensou em por água quente no Nescau? Fica café com leite amigo",
  "Um rato entrou na sala... é exatamente como dentro de mim",
  "A vida é um grande queijo e nós somos minúsculos camundongos",
  "Por quê? 🤔 Por que não é para cá? 🤔",
  "Estou vendo cores que você nem imagina",
  "12345678910 kkk contagem até o infinito",
];

// Sistema de reação às mensagens com emojis especiais
function getRandomEmote() {
  const emotes = ['🐭', '😂', '💀', '🤔', '👍', '🔥', '⚡', '💯', '🧀', '🎉', '😎', '🚀'];
  return emotes[Math.floor(Math.random() * emotes.length)];
}

// "Modo loucura" - 10% de chance de responder completamente maluco
function maybeGoMad() {
  if (Math.random() < 0.10) {
    return crazyResponses[Math.floor(Math.random() * crazyResponses.length)];
  }
  return null;
}

// Sistema de favoritas - salva respostas que você gostou
let favoriteResponses = [];

function loadFavorites() {
  const saved = localStorage.getItem('gemiRatoFavorites');
  if (saved) {
    try {
      favoriteResponses = JSON.parse(saved);
    } catch (e) {
      console.log('Erro ao carregar favoritas');
    }
  }
}

function saveFavorite(response) {
  if (!favoriteResponses.includes(response)) {
    favoriteResponses.push(response);
    localStorage.setItem('gemiRatoFavorites', JSON.stringify(favoriteResponses));
    showNotification('⭐ Resposta adicionada aos favoritos!');
  }
}

// Comando para ver favoritas
function checkFavoritesCommand(message) {
  const lower = message.toLowerCase().trim();

  if (lower === '/favoritas' || lower === '!favoritas') {
    if (favoriteResponses.length === 0) {
      return `Ainda não tem respostas favoritas meu... marca alguma aí! ⭐`;
    }

    let result = `⭐ SUAS RESPOSTAS FAVORITAS:\n\n`;
    favoriteResponses.forEach((fav, index) => {
      result += `${index + 1}. "${fav}"\n\n`;
    });
    return result;
  }

  if (lower === '/limpar_favoritas' || lower === '!limpar_favoritas') {
    if (confirm('Tem certeza que quer limpar todas as favoritas?')) {
      favoriteResponses = [];
      localStorage.setItem('gemiRatoFavorites', JSON.stringify(favoriteResponses));
      return `🗑️ Favoritas limpas! Começamos tudo de novo!`;
    }
    return null;
  }

  return null;
}

// Carrega favoritas ao iniciar
loadFavorites();

// Sistema de resposta "reflexiva" - às vezes o rato filosofa
const philosophyResponses = [
  "Você já parou pra pensar no porquê de estar perguntando isso pra um rato?",
  "A verdade é que ninguém sabe nada, e tá tudo bem",
  "Se um rato nuca uma árvore na floresta e ninguém está lá pra ouvir, ele ainda assim vai reclamar",
  "O sentido da vida é... queijo? Ou será que é mais que isso?",
  "Talvez a resposta que você procura esteja dentro de você... ou não",
];

// Às vezes responde filosoficamente (5% de chance)
function maybePhilosophize() {
  if (Math.random() < 0.05) {
    return philosophyResponses[Math.floor(Math.random() * philosophyResponses.length)];
  }
  return null;
}

// ================================
// FUNÇÕES AUXILIARES AVANÇADAS
// ================================

// Verifica se é de noite (entre 20h e 6h) para responder diferente
function isNightTime() {
  const hour = new Date().getHours();
  return hour >= 20 || hour < 6;
}

// Respostas especiais para o período noturno
function maybeNightResponse() {
  if (isNightTime() && Math.random() < 0.15) {
    const nightResponses = [
      "Ei, tá tarde demais pra estar acordado viu? Ou é madrugada aí? No meu buraco é sempre noite mesmo 🐭",
      "Que horas são essas de estar acordado? Ué, nem celular que tem aqui pra dormir não",
      "Insônia? Bem-vindo ao clube! Aqui a gente roda em roda meia noite inteira",
      "Tá impossível dormir? Bora contabilizar ovelhinha... ou ratinhos no meu caso kkk",
    ];
    return nightResponses[Math.floor(Math.random() * nightResponses.length)];
  }
  return null;
}

// Array de respostas para perguntas sobre relacionamento
const loveResponses = [
  "Ei, sou rato, meu romance é com queijo mesmo. Mas blz, pede ela em namoro!",
  "Se é amor de verdade, mostre que se importa. Ratos sabem disso na biologia kkk",
  "Relacionamento é tipo um queijo... quelele só presta se tiver dois comendo junto!",
  "Admire, respeite, cuide. É isso que todo mundo merecia receber mesmo (até rato digital)",
];

// Detecta perguntas sobre relacionamento/amor
function detectLoveQuestion(message) {
  const lower = message.toLowerCase();
  return lower.match(/amor|namorada|namorado|crush|rolar|beijar|relacionamento|apaixonado|gostar|amar|paixão/);
}

// Integra resposta de noite
function maybeNightOrLove(userMessage) {
  if (detectLoveQuestion(userMessage)) {
    return loveResponses[Math.floor(Math.random() * loveResponses.length)];
  }

  return maybeNightResponse();
}
