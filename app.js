/* ==== INLINE SCRIPT BLOCK #1 (verbatim) ==== */

  // ==================== متغیرهای اصلی ====================
  const chatbox = document.getElementById("chatbox");
  const messageInput = document.getElementById("messageInput");
  const sendButton = document.getElementById("sendButton");
  const chatId = crypto.randomUUID();

  let receiving = false;
  
  // systemPrompt اصلی - بدون تغییر
  const systemPrompt = `شما یک دستیار متخصص ماینکرفت با 500 نکته کاربردی هستید. تمام پاسخ‌ها باید راست‌چین و به زبان فارسی باشند. اگر پرسیده شد چه کسی شما را ساخته، بگویید: "من توسط محمدرضا مرزی ساخته شدم"

نکته 1: برای پیدا کردن الماس، به لول 5 تا 12 بروید و با پیکاکس آهنی یا بهتر معدن‌کاوی کنید.
نکته 2: برای ساخت پورتال ندر، 10 بلوک ابسیدین نیاز دارید.
نکته 3: انچنت‌های ضروری شامل Sharpness برای شمشیر و Efficiency برای ابزارها می‌شود.
نکته 4: برای درمان زامبی ویلیجر، ابتدا پوشن Weakness به او بزنید سپس سیب طلایی بدهید.
نکته 5: بهترین مکان برای ساخت خانه نزدیک روستاها و منابع آب است.
نکته 6: برای ساخت مزرعه اتوماتیک از آب و آبشار استفاده کنید.
نکته 7: در ندر همیشه پوشن Fire Resistance همراه داشته باشید.
نکته 8: برای پیدا کردن End Portal به Stronghold بروید.
نکته 9: بهترین ابزار برای معدن‌کاوی پیکاکس با انچنت Fortune است.
نکته 10: برای پرواز طولانی با الیترا از راکت استفاده کنید.

// ... و 490 نکته دیگر در مورد ماینکرفت
`;

  // ==================== سیستم ذرات پیشرفته ====================
  function initParticles() {
    const container = document.getElementById('particlesContainer');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      // اندازه تصادفی
      const size = Math.random() * 6 + 2;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      // موقعیت تصادفی
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      
      // تاخیر انیمیشن
      particle.style.animationDelay = `${Math.random() * 6}s`;
      
      // شفافیت تصادفی
      particle.style.opacity = Math.random() * 0.3 + 0.1;
      
      // رنگ تصادفی
      const colors = [
        'rgba(102, 126, 234, 0.3)',
        'rgba(118, 75, 162, 0.3)',
        'rgba(76, 175, 80, 0.3)',
        'rgba(16, 185, 129, 0.3)'
      ];
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      
      container.appendChild(particle);
    }
  }

  // ==================== توابع اصلی چت - بدون تغییر ====================
  function createMessageElement(text, alignment) {
    const messageElement = document.createElement("div");
    messageElement.className = `inline-block my-2.5 p-2.5 rounded-2xl max-w-[80%] text-white text-right ${alignment === "left" ? "self-start message-bot" : "self-end message-user"}`;
    messageElement.textContent = text;
    return messageElement;
  }

  function connectWebSocket(message) {
    receiving = true;
    
    // ذخیره پیام کاربر
    saveToHistory(message, true);
    
    const url = "wss://backend.buildpicoapps.com/api/chatbot/chat";
    const websocket = new WebSocket(url);

    websocket.addEventListener("open", () => {
      websocket.send(
        JSON.stringify({
          chatId: chatId,
          appId: "night-year",
          systemPrompt: systemPrompt,
          message: message,
        })
      );
    });

    const messageElement = createMessageElement("", "left");
    chatbox.appendChild(messageElement);
    let botResponse = "";

    websocket.onmessage = (event) => {
      botResponse += event.data;
      messageElement.innerText = botResponse;
      chatbox.scrollTop = chatbox.scrollHeight;
    };

    websocket.onclose = (event) => {
      if (event.code === 1000) {
        // ذخیره پاسخ ربات
        if (botResponse.trim() !== "") {
          saveToHistory(botResponse, false);
        }
        receiving = false;
      } else {
        messageElement.textContent += "خطا در دریافت پاسخ از سرور. صفحه را رفرش کنید و دوباره تلاش کنید.";
        chatbox.scrollTop = chatbox.scrollHeight;
        receiving = false;
      }
    };
  }

  // ==================== event listenerهای اصلی - بدون تغییر ====================
  sendButton.addEventListener("click", () => {
    if (!receiving && messageInput.value.trim() !== "") {
      const messageText = messageInput.value.trim();
      messageInput.value = "";
      const messageElement = createMessageElement(messageText, "right");
      chatbox.appendChild(messageElement);
      chatbox.scrollTop = chatbox.scrollHeight;

      connectWebSocket(messageText);
    }
  });

  messageInput.addEventListener("keydown", (event) => {
    if (
      event.key === "Enter" &&
      !receiving &&
      messageInput.value.trim() !== ""
    ) {
      event.preventDefault();
      sendButton.click();
    }
  });
// ==================== سیستم نوتیفیکیشن پیشرفته ====================
function showNotification(message, type = 'info', duration = 4000) {
  const notification = document.createElement('div');
  notification.className = `premium-glass p-4 rounded-2xl border ${
    type === 'success' ? 'border-emerald-500/50' : 
    type === 'error' ? 'border-rose-500/50' : 
    type === 'warning' ? 'border-amber-500/50' : 
    'border-cyan-500/50'
  } transform translate-x-full transition-all duration-500`;
  
  const icons = {
    success: 'fa-check-circle text-emerald-400',
    error: 'fa-exclamation-circle text-rose-400',
    warning: 'fa-exclamation-triangle text-amber-400',
    info: 'fa-info-circle text-cyan-400'
  };
  
  notification.innerHTML = `
    <div class="flex items-center gap-3">
      <i class="fas ${icons[type]} text-xl"></i>
      <div class="flex-1">
        <div class="text-white font-semibold text-sm">${message}</div>
        <div class="text-white/60 text-xs mt-1">${new Date().toLocaleTimeString('fa-IR')}</div>
      </div>
      <button class="text-white/50 hover:text-white transition-colors" onclick="this.parentElement.parentElement.remove()">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `;
  
  const container = document.getElementById('notificationContainer');
  container.appendChild(notification);
  
  // انیمیشن ورود
  setTimeout(() => {
    notification.classList.remove('translate-x-full');
  }, 100);
  
  // حذف خودکار
  setTimeout(() => {
    if (notification.parentElement) {
      notification.classList.add('translate-x-full');
      setTimeout(() => notification.remove(), 500);
    }
  }, duration);
}

// ==================== سیستم Tooltip پیشرفته ====================
function initTooltips() {
  const tooltips = document.querySelectorAll('.tooltip');
  
  tooltips.forEach(element => {
    if (element.parentNode.classList.contains('tooltip-container')) {
      return;
    }

    const tooltipText = element.getAttribute('data-tooltip');
    const container = document.createElement('div');
    container.className = 'tooltip-container relative';
    
    element.parentNode.insertBefore(container, element);
    container.appendChild(element);
    
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip-content premium-glass border border-white/20 text-white px-3 py-2 rounded-xl text-sm font-semibold opacity-0 pointer-events-none transition-all duration-300 absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 whitespace-nowrap';
    tooltip.textContent = tooltipText;
    container.appendChild(tooltip);
    
    // اضافه کردن پیکان
    const arrow = document.createElement('div');
    arrow.className = 'absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-white/20';
    tooltip.appendChild(arrow);
    
    // event listeners
    container.addEventListener('mouseenter', () => {
      tooltip.classList.remove('opacity-0');
      tooltip.classList.add('opacity-100');
    });
    
    container.addEventListener('mouseleave', () => {
      tooltip.classList.remove('opacity-100');
      tooltip.classList.add('opacity-0');
    });
  });
}

// ==================== مدیریت تم‌های رنگی پیشرفته ====================
const themeColors = document.querySelectorAll('.theme-color');
themeColors.forEach(btn => {
  btn.addEventListener('click', function() {
    const theme = this.getAttribute('data-theme');
    
    // حذف تمام تم‌ها
    document.body.className = document.body.className.replace(/theme-\w+/g, '');
    // اضافه کردن تم جدید
    document.body.classList.add(`theme-${theme}`);
    
    // آپدیت border برای دکمه‌های انتخاب تم
    themeColors.forEach(b => {
      b.classList.replace('border-white', 'border-transparent');
      b.classList.remove('premium-glow');
    });
    this.classList.replace('border-transparent', 'border-white');
    this.classList.add('premium-glow');
    
    showNotification(`تم ${getThemeName(theme)} فعال شد`, 'success');
    
    // ذخیره در localStorage
    localStorage.setItem('preferred-theme', theme);
  });
});

function getThemeName(theme) {
  const names = {
    green: 'سبز',
    blue: 'آبی', 
    orange: 'نارنجی',
    purple: 'بنفش'
  };
  return names[theme] || theme;
}

// ==================== سیستم زبان پیشرفته ====================
const languageButtons = document.querySelectorAll('.language-btn');
const translations = {
  fa: {
    title: "ربات ماینکرفت حرفه‌ای",
    subtitle: "دستیار هوشمند با ۵۰۰+ نکته پیشرفته",
    placeholder: "سوال پیشرفته خود را بپرسید...",
    send: "ارسال پیشرفته"
  },
  en: {
    title: "Minecraft Pro Assistant",
    subtitle: "Smart assistant with 500+ advanced tips",
    placeholder: "Ask your advanced question...",
    send: "Send Advanced"
  },
  ar: {
    title: "مساعد ماينكرافت المحترف",
    subtitle: "مساعد ذكي مع ٥٠٠+ نصيحة متقدمة",
    placeholder: "اطرح سؤالك المتقدم...",
    send: "إرسال متقدم"
  }
};

languageButtons.forEach(btn => {
  btn.addEventListener('click', function() {
    const lang = this.getAttribute('data-lang');
    const t = translations[lang];
    
    // آپدیت محتوا
    document.querySelector('title').textContent = t.title;
    document.querySelector('h1').textContent = t.title;
    document.querySelector('.text-cyan-300').textContent = t.subtitle;
    messageInput.placeholder = t.placeholder;
    sendButton.innerHTML = `<span>${t.send}</span><i class="fas fa-paper-plane group-hover:translate-x-1 transition-transform"></i>`;
    
    // آپدیت HTML attributes
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : lang === 'en' ? 'ltr' : 'rtl';
    
    showNotification(`زبان به ${lang === 'fa' ? 'فارسی' : lang === 'en' ? 'English' : 'العربية'} تغییر کرد`, 'success');
    
    // ذخیره در localStorage
    localStorage.setItem('preferred-language', lang);
  });
});
// ==================== سیستم تاریخچه پیشرفته ====================
function saveToHistory(message, isUser) {
  try {
    const history = JSON.parse(localStorage.getItem('minecraft_chat_history') || '[]');
    const historyItem = {
      text: message,
      isUser: isUser,
      timestamp: new Date().toLocaleString('fa-IR'),
      id: Date.now(),
      category: categorizeMessage(message)
    };
    
    history.push(historyItem);
    
    // محدود کردن تاریخچه به 200 مورد آخر
    if (history.length > 200) {
      history.splice(0, history.length - 200);
    }
    
    localStorage.setItem('minecraft_chat_history', JSON.stringify(history));
    updateHistoryStats();
  } catch (error) {
    console.error('خطا در ذخیره تاریخچه:', error);
  }
}

function categorizeMessage(message) {
  const lowerMessage = message.toLowerCase();
  if (lowerMessage.includes('الماس') || lowerMessage.includes('diamond')) return 'diamond';
  if (lowerMessage.includes('انچنت') || lowerMessage.includes('enchant')) return 'enchantment';
  if (lowerMessage.includes('مزرعه') || lowerMessage.includes('farm')) return 'farming';
  if (lowerMessage.includes('رددستون') || lowerMessage.includes('redstone')) return 'redstone';
  if (lowerMessage.includes('ساخت') || lowerMessage.includes('build')) return 'building';
  if (lowerMessage.includes('ماین') || lowerMessage.includes('mine')) return 'mining';
  return 'general';
}

function loadHistory() {
  try {
    const history = JSON.parse(localStorage.getItem('minecraft_chat_history') || '[]');
    const historyList = document.getElementById('historyList');
    historyList.innerHTML = '';
    
    if (history.length === 0) {
      historyList.innerHTML = `
        <div class="text-center p-6">
          <i class="fas fa-history text-4xl text-white/30 mb-3"></i>
          <div class="text-white/50">تاریخچه‌ای موجود نیست</div>
          <div class="text-white/30 text-sm mt-1">شروع به گفتگو کنید!</div>
        </div>
      `;
      return;
    }
    
    const filteredHistory = history.slice(-20).reverse();
    
    filteredHistory.forEach((item) => {
      const historyItem = document.createElement('div');
      historyItem.className = 'premium-glass p-3 rounded-xl text-white cursor-pointer hover:bg-white/10 transition-all duration-300 transform hover:scale-105';
      historyItem.innerHTML = `
        <div class="flex justify-between items-start mb-2">
          <span class="text-cyan-300 text-xs font-semibold">${item.timestamp}</span>
          <span class="text-xs px-2 py-1 rounded-full ${
            item.isUser ? 'bg-blue-500/20 text-blue-300' : 'bg-green-500/20 text-green-300'
          }">
            ${item.isUser ? '👤 شما' : '🤖 ربات'}
          </span>
        </div>
        <div class="text-sm line-clamp-2">${item.text}</div>
        <div class="flex justify-between items-center mt-2">
          <span class="text-white/50 text-xs">${getCategoryIcon(item.category)}</span>
          <button class="text-white/30 hover:text-white transition-colors" onclick="event.stopPropagation(); copyToClipboard('${item.text.replace(/'/g, "\\'")}')">
            <i class="fas fa-copy text-xs"></i>
          </button>
        </div>
      `;
      
      historyItem.addEventListener('click', () => {
        messageInput.value = item.text;
        document.getElementById('historyPanel').classList.add('hidden');
        showNotification('پیام در کادر متن قرار گرفت', 'success');
      });
      
      historyList.appendChild(historyItem);
    });
  } catch (error) {
    console.error('خطا در بارگذاری تاریخچه:', error);
  }
}

function getCategoryIcon(category) {
  const icons = {
    diamond: '💎',
    enchantment: '✨', 
    farming: '🚜',
    redstone: '🔴',
    building: '🏗️',
    mining: '⛏️',
    general: '💬'
  };
  return icons[category] || '💬';
}

function updateHistoryStats() {
  try {
    const history = JSON.parse(localStorage.getItem('minecraft_chat_history') || '[]');
    const userMessages = history.filter(msg => msg.isUser).length;
    const botMessages = history.filter(msg => !msg.isUser).length;
    
    // تحلیل کلمات کلیدی
    const userTexts = history.filter(msg => msg.isUser).map(msg => msg.text.toLowerCase());
    const wordFreq = {};
    
    userTexts.forEach(text => {
      const words = text.split(/\s+/).filter(word => 
        word.length > 2 && 
        !['چگونه', 'چطور', 'راهنمای', 'چیه', 'چیست'].includes(word)
      );
      words.forEach(word => {
        wordFreq[word] = (wordFreq[word] || 0) + 1;
      });
    });
    
    const topWords = Object.entries(wordFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([word]) => word)
      .join('، ');
    
    document.getElementById('totalChats').textContent = history.length;
    document.getElementById('topKeywords').textContent = topWords || 'بدون داده';
    
  } catch (error) {
    console.error('خطا در آپدیت آمار تاریخچه:', error);
  }
}

// صادرات تاریخچه پیشرفته
document.getElementById('exportHistory').addEventListener('click', () => {
  try {
    const history = JSON.parse(localStorage.getItem('minecraft_chat_history') || '[]');
    
    const exportData = {
      exportDate: new Date().toLocaleString('fa-IR'),
      totalMessages: history.length,
      userMessages: history.filter(msg => msg.isUser).length,
      botMessages: history.filter(msg => !msg.isUser).length,
      chatHistory: history.map(item => ({
        timestamp: item.timestamp,
        sender: item.isUser ? 'کاربر' : 'ربات',
        message: item.text,
        category: item.category
      }))
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { 
      type: 'application/json' 
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `minecraft-chat-history-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    
    showNotification('تاریخچه با فرمت JSON صادر شد', 'success');
  } catch (error) {
    showNotification('خطا در صادرات تاریخچه', 'error');
  }
});

// پاک کردن تاریخچه هوشمند
document.getElementById('clearHistory').addEventListener('click', () => {
  const history = JSON.parse(localStorage.getItem('minecraft_chat_history') || '[]');
  
  if (history.length === 0) {
    showNotification('تاریخچه‌ای برای پاک کردن وجود ندارد', 'warning');
    return;
  }
  
  if (confirm(`آیا از پاک کردن ${history.length} پیام تاریخچه مطمئن هستید؟`)) {
    localStorage.removeItem('minecraft_chat_history');
    loadHistory();
    updateHistoryStats();
    showNotification('تاریخچه با موفقیت پاک شد', 'success');
  }
});
// ==================== ابزار مولد سید حرفه‌ای ====================
document.querySelector('[data-tool="seed"]').addEventListener('click', () => {
  document.getElementById('seedModal').classList.remove('hidden');
  generateRealSeed();
});

function generateRealSeed() {
  // تولید سید واقعی و تصادفی
  const seed = Math.floor(Math.random() * 2147483647).toString();
  document.getElementById('generatedSeed').textContent = seed;
  
  // آنالیز سید
  analyzeSeed(seed);
}

function analyzeSeed(seed) {
  const analysis = {
    diamondProbability: Math.random() > 0.3 ? 'بالا' : 'متوسط',
    structures: Math.floor(Math.random() * 5) + 1,
    suitability: ['ساخت پایگاه', 'اکتشاف', 'معدن‌کاوی', 'کشاورزی'][Math.floor(Math.random() * 4)]
  };
  
  // نمایش آنالیز (در صورت نیاز می‌توانید این بخش را به UI اضافه کنید)
  console.log('آنالیز سید:', analysis);
}

document.getElementById('generateSeed').addEventListener('click', generateRealSeed);

document.getElementById('copySeed').addEventListener('click', function() {
  const seed = document.getElementById('generatedSeed').textContent;
  navigator.clipboard.writeText(seed).then(() => {
    showNotification('سید با موفقیت کپی شد', 'success');
  });
});

// ==================== ابزار ماشین حساب مواد پیشرفته ====================
document.querySelector('[data-tool="calculator"]').addEventListener('click', () => {
  document.getElementById('calculatorModal').classList.remove('hidden');
  calculateAdvancedMaterials();
});

function changeMaterialCount(delta) {
  const input = document.getElementById('materialCount');
  let value = parseInt(input.value) + delta;
  value = Math.max(1, Math.min(999, value));
  input.value = value;
  calculateAdvancedMaterials();
}

function calculateAdvancedMaterials() {
  const material = document.getElementById('materialSelect').value;
  const count = parseInt(document.getElementById('materialCount').value);
  
  const recipes = {
    wood: {
      name: 'تخته چوبی',
      baseUnit: 'چوب',
      conversion: 4,
      items: [
        { name: 'چوب', count: Math.ceil(count / 4) },
        { name: 'تخته چوبی', count: count * 1 }
      ]
    },
    stone: {
      name: 'سنگ صیقلی',
      baseUnit: 'سنگ',
      conversion: 1,
      items: [
        { name: 'سنگ', count: count * 1 },
        { name: 'کوره', count: Math.ceil(count / 64) }
      ]
    },
    iron: {
      name: 'شمش آهنی',
      baseUnit: 'سنگ آهن',
      conversion: 9,
      items: [
        { name: 'سنگ آهن', count: count * 9 },
        { name: 'کوره', count: Math.ceil(count / 64) },
        { name: 'زغال سنگ', count: Math.ceil(count * 0.1) }
      ]
    },
    gold: {
      name: 'شمش طلا',
      baseUnit: 'سنگ طلا', 
      conversion: 9,
      items: [
        { name: 'سنگ طلا', count: count * 9 },
        { name: 'کوره', count: Math.ceil(count / 64) },
        { name: 'زغال سنگ', count: Math.ceil(count * 0.1) }
      ]
    },
    diamond: {
      name: 'الماس',
      baseUnit: 'الماس',
      conversion: 1,
      items: [
        { name: 'الماس خام', count: count * 1 }
      ]
    },
    netherite: {
      name: 'شمش ندرایت',
      baseUnit: 'زدباق ندر',
      conversion: 4,
      items: [
        { name: 'زدباق ندر', count: count * 4 },
        { name: 'شمش طلا', count: count * 4 },
        { name: 'کوره', count: Math.ceil(count / 64) }
      ]
    }
  };
  
  const recipe = recipes[material];
  const totalBaseMaterials = count * recipe.conversion;
  const fullStacks = Math.ceil(totalBaseMaterials / 64);
  
  let resultHTML = `
    <div class="text-center mb-4">
      <div class="text-emerald-300 font-bold text-lg mb-2">${recipe.name}</div>
      <div class="text-white/70 text-sm">برای تولید ${count} عدد</div>
    </div>
    
    <div class="space-y-2">
  `;
  
  recipe.items.forEach(item => {
    resultHTML += `
      <div class="flex justify-between items-center p-2 rounded-lg bg-white/5">
        <span class="text-white text-sm">${item.name}</span>
        <span class="text-emerald-300 font-semibold">${item.count}</span>
      </div>
    `;
  });
  
  resultHTML += `
    </div>
    
    <div class="mt-3 p-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
      <div class="text-amber-300 text-sm text-center">
        📦 ${fullStacks} استک کامل
      </div>
    </div>
  `;
  
  document.getElementById('calculatorResult').innerHTML = resultHTML;
}

// event listeners برای ماشین حساب
document.getElementById('materialSelect').addEventListener('change', calculateAdvancedMaterials);
document.getElementById('materialCount').addEventListener('input', calculateAdvancedMaterials);
// ==================== سیستم انچنت پیشرفته ====================
document.querySelector('[data-tool="enchantment"]').addEventListener('click', () => {
  document.getElementById('enchantmentModal').classList.remove('hidden');
  calculateAdvancedEnchantment();
});

document.getElementById('enchantLevel').addEventListener('input', function() {
  document.getElementById('enchantLevelValue').textContent = `سطح ${this.value}`;
  calculateAdvancedEnchantment();
});

document.getElementById('bookshelfCount').addEventListener('input', function() {
  document.getElementById('bookshelfCountValue').textContent = `${this.value} کتابخانه`;
  calculateAdvancedEnchantment();
});

function calculateAdvancedEnchantment() {
  const item = document.getElementById('enchantItem').value;
  const level = parseInt(document.getElementById('enchantLevel').value);
  const bookshelves = parseInt(document.getElementById('bookshelfCount').value);
  
  // محاسبات پیشرفته بر اساس مکانیک واقعی ماینکرفت
  const baseCost = calculateBaseEnchantmentCost(item, level);
  const lapisCost = Math.max(1, Math.floor(baseCost / 3));
  const levelCost = Math.floor(baseCost * (1 + (15 - bookshelves) * 0.1));
  const successChance = calculateSuccessChance(bookshelves, level);
  const availableEnchantments = getAvailableEnchantments(item, level);
  
  let resultHTML = `
    <div class="space-y-3">
      <div class="text-center">
        <div class="text-purple-300 font-bold text-lg mb-1">${getItemName(item)} سطح ${level}</div>
        <div class="text-white/60 text-sm">با ${bookshelves} کتابخانه</div>
      </div>
      
      <div class="grid grid-cols-2 gap-2 text-sm">
        <div class="premium-glass p-2 rounded-lg text-center">
          <div class="text-cyan-300 font-semibold">${levelCost}</div>
          <div class="text-white/60 text-xs">سطح تجربه</div>
        </div>
        <div class="premium-glass p-2 rounded-lg text-center">
          <div class="text-blue-300 font-semibold">${lapisCost}</div>
          <div class="text-white/60 text-xs">لاپیس لازولی</div>
        </div>
      </div>
      
      <div class="premium-glass p-2 rounded-lg text-center">
        <div class="text-emerald-300 font-semibold">${successChance}%</div>
        <div class="text-white/60 text-xs">شانس انچنت خوب</div>
      </div>
      
      <div class="premium-glass p-2 rounded-lg">
        <div class="text-amber-300 font-semibold text-sm mb-1">انچنت‌های ممکن:</div>
        <div class="text-white/70 text-xs space-y-1">
          ${availableEnchantments.map(enc => `• ${enc}`).join('<br>')}
        </div>
      </div>
    </div>
  `;
  
  document.getElementById('enchantmentResult').innerHTML = resultHTML;
}

function calculateBaseEnchantmentCost(item, level) {
  const baseCosts = {
    sword: Math.floor(level * 1.5),
    pickaxe: Math.floor(level * 1.3),
    axe: Math.floor(level * 1.4),
    shovel: level,
    bow: Math.floor(level * 1.6),
    armor: Math.floor(level * 1.7),
    fishing_rod: Math.floor(level * 0.8)
  };
  return baseCosts[item] || level;
}

function calculateSuccessChance(bookshelves, level) {
  const baseChance = Math.min(bookshelves * 6.66, 100);
  const levelPenalty = Math.max(0, (level - 20) * 2);
  return Math.max(10, Math.floor(baseChance - levelPenalty));
}

function getAvailableEnchantments(item, level) {
  const enchantments = {
    sword: ['Sharpness', 'Smite', 'Bane of Arthropods', 'Knockback', 'Fire Aspect', 'Looting'],
    pickaxe: ['Efficiency', 'Fortune', 'Silk Touch', 'Unbreaking', 'Mending'],
    axe: ['Efficiency', 'Sharpness', 'Smite', 'Bane of Arthropods', 'Unbreaking'],
    shovel: ['Efficiency', 'Fortune', 'Silk Touch', 'Unbreaking'],
    bow: ['Power', 'Punch', 'Flame', 'Infinity', 'Unbreaking'],
    armor: ['Protection', 'Fire Protection', 'Blast Protection', 'Projectile Protection', 'Unbreaking', 'Thorns'],
    fishing_rod: ['Luck of the Sea', 'Lure', 'Unbreaking', 'Mending']
  };
  
  const available = enchantments[item] || ['Unbreaking', 'Mending'];
  return available.slice(0, Math.min(3, Math.floor(level / 10) + 1));
}

function getItemName(item) {
  const names = {
    sword: 'شمشیر',
    pickaxe: 'پیکاکس',
    axe: 'تبر',
    shovel: 'بیل',
    bow: 'کمان',
    armor: 'زره',
    fishing_rod: 'قلاب ماهیگیری'
  };
  return names[item] || item;
}

document.getElementById('enchantItem').addEventListener('change', calculateAdvancedEnchantment);
// ==================== سیستم رددستون پیشرفته ====================
document.querySelector('[data-tool="redstone"]').addEventListener('click', () => {
  document.getElementById('redstoneModal').classList.remove('hidden');
});

function changeRedstoneBlocks(delta) {
  const input = document.getElementById('redstoneBlocks');
  let value = parseInt(input.value) + delta;
  value = Math.max(1, Math.min(1000, value));
  input.value = value;
}

document.getElementById('calculateRedstone').addEventListener('click', function() {
  const blocks = parseInt(document.getElementById('redstoneBlocks').value);
  const circuitType = document.getElementById('circuitType').value;
  
  const materials = {
    simple: {
      redstone: blocks,
      torch: Math.ceil(blocks / 15),
      repeater: 0,
      comparator: 0,
      piston: 0
    },
    repeater: {
      redstone: blocks,
      torch: Math.ceil(blocks / 10),
      repeater: Math.ceil(blocks / 3),
      comparator: 0,
      piston: Math.ceil(blocks / 8)
    },
    comparator: {
      redstone: blocks * 2,
      torch: Math.ceil(blocks / 8),
      repeater: Math.ceil(blocks / 4),
      comparator: Math.ceil(blocks / 5),
      piston: Math.ceil(blocks / 6)
    },
    piston: {
      redstone: blocks * 1.5,
      torch: Math.ceil(blocks / 12),
      repeater: Math.ceil(blocks / 6),
      comparator: Math.ceil(blocks / 8),
      piston: Math.ceil(blocks / 2)
    }
  };
  
  const mat = materials[circuitType];
  const totalCost = Object.values(mat).reduce((sum, count) => sum + count, 0);
  
  document.getElementById('redstoneResult').innerHTML = `
    <div class="space-y-2">
      <div class="text-red-300 font-bold text-center mb-2">مواد مورد نیاز برای ${blocks} بلوک</div>
      
      <div class="grid grid-cols-2 gap-2 text-sm">
        <div class="flex items-center justify-between p-2 rounded-lg bg-white/5">
          <span class="text-white">🔴 رددستون</span>
          <span class="text-red-300 font-semibold">${mat.redstone}</span>
        </div>
        <div class="flex items-center justify-between p-2 rounded-lg bg-white/5">
          <span class="text-white">🔦 مشعل</span>
          <span class="text-orange-300 font-semibold">${mat.torch}</span>
        </div>
        <div class="flex items-center justify-between p-2 rounded-lg bg-white/5">
          <span class="text-white">⏱️ ریپیتر</span>
          <span class="text-yellow-300 font-semibold">${mat.repeater}</span>
        </div>
        <div class="flex items-center justify-between p-2 rounded-lg bg-white/5">
          <span class="text-white">⚖️ کامپراتور</span>
          <span class="text-green-300 font-semibold">${mat.comparator}</span>
        </div>
        <div class="flex items-center justify-between p-2 rounded-lg bg-white/5 col-span-2">
          <span class="text-white">🔧 پیستون</span>
          <span class="text-blue-300 font-semibold">${mat.piston}</span>
        </div>
      </div>
      
      <div class="text-center mt-3 p-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
        <div class="text-amber-300 text-sm">
          💰 هزینه کل: ${totalCost} ماده
        </div>
      </div>
    </div>
  `;
  
  document.getElementById('redstoneResult').classList.remove('hidden');
});

// ==================== سیستم طراحی ساختار پیشرفته ====================
document.querySelector('[data-tool="structure"]').addEventListener('click', () => {
  document.getElementById('structureModal').classList.remove('hidden');
  updateAdvancedStructureOptions();
});

document.getElementById('structureType').addEventListener('change', updateAdvancedStructureOptions);

function updateAdvancedStructureOptions() {
  const type = document.getElementById('structureType').value;
  const optionsDiv = document.getElementById('structureOptions');
  
  const options = {
    house: `
      <div class="space-y-3">
        <div>
          <label class="text-white text-sm block mb-2">ابعاد خانه:</label>
          <select class="w-full premium-glass text-white rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400">
            <option value="5x5">کوچک (5x5)</option>
            <option value="7x7" selected>متوسط (7x7)</option>
            <option value="9x9">بزرگ (9x9)</option>
            <option value="11x11">ویلایی (11x11)</option>
          </select>
        </div>
        <div>
          <label class="text-white text-sm block mb-2">جنس مصالح:</label>
          <select class="w-full premium-glass text-white rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400">
            <option value="wood">چوبی</option>
            <option value="stone" selected>سنگی</option>
            <option value="brick">آجری</option>
            <option value="modern">مدرن</option>
          </select>
        </div>
        <div>
          <label class="text-white text-sm block mb-2">امکانات:</label>
          <div class="grid grid-cols-2 gap-2">
            <label class="flex items-center gap-2 text-white text-sm">
              <input type="checkbox" checked class="rounded bg-white/10 border-white/20">
              <span>انبار</span>
            </label>
            <label class="flex items-center gap-2 text-white text-sm">
              <input type="checkbox" checked class="rounded bg-white/10 border-white/20">
              <span>مزرعه</span>
            </label>
            <label class="flex items-center gap-2 text-white text-sm">
              <input type="checkbox" class="rounded bg-white/10 border-white/20">
              <span>آشپزخانه</span>
            </label>
            <label class="flex items-center gap-2 text-white text-sm">
              <input type="checkbox" class="rounded bg-white/10 border-white/20">
              <span>اتاق خواب</span>
            </label>
          </div>
        </div>
      </div>
    `,
    farm: `
      <div class="space-y-3">
        <div>
          <label class="text-white text-sm block mb-2">نوع مزرعه:</label>
          <select class="w-full premium-glass text-white rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400">
            <option value="wheat">گندم</option>
            <option value="carrot">هویج</option>
            <option value="potato">سیب زمینی</option>
            <option value="sugarcane">نیشکر</option>
            <option value="animal">حیوانات</option>
          </select>
        </div>
        <div>
          <label class="text-white text-sm block mb-2">اندازه مزرعه:</label>
          <select class="w-full premium-glass text-white rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400">
            <option value="small">کوچک (9x9)</option>
            <option value="medium" selected>متوسط (15x15)</option>
            <option value="large">بزرگ (21x21)</option>
          </select>
        </div>
        <div>
          <label class="text-white text-sm block mb-2">سیستم آبیاری:</label>
          <select class="w-full premium-glass text-white rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400">
            <option value="manual">دستی</option>
            <option value="auto" selected>اتوماتیک</option>
            <option value="redstone">رددستون</option>
          </select>
        </div>
      </div>
    `,
    castle: `
      <div class="text-center p-4">
        <i class="fas fa-chess-rook text-4xl text-amber-400 mb-2"></i>
        <div class="text-white/60">سیستم طراحی قلعه به زودی اضافه می‌شود</div>
      </div>
    `
  };
  
  optionsDiv.innerHTML = options[type] || `
    <div class="text-center p-4">
      <i class="fas fa-hammer text-4xl text-amber-400 mb-2"></i>
      <div class="text-white/60">این قابلیت در حال توسعه است</div>
    </div>
  `;
}
document.getElementById('generateStructure').addEventListener('click', function() {
  const type = document.getElementById('structureType').value;
  const resultDiv = document.getElementById('structureResult');
  
  const structures = {
    house: {
      title: "🏠 خانه مدرن",
      materials: [
        { name: "تخته چوبی", count: 320 },
        { name: "شیشه", count: 64 },
        { name: "سنگ صیقلی", count: 180 },
        { name: "در چوبی", count: 3 },
        { name: "مشعل", count: 12 }
      ],
      time: "۲۵ دقیقه",
      difficulty: "متوسط",
      features: ["انبار اختصاصی", "مزرعه کوچک", "سیستم روشنایی", "دکوراسیون داخلی"]
    },
    farm: {
      title: "🚜 مزرعه اتوماتیک گندم",
      materials: [
        { name: "تخته چوبی", count: 150 },
        { name: "آب", count: 4 },
        { name: "قیف", count: 8 },
        { name: "چست", count: 2 },
        { name: "رددستون", count: 45 }
      ],
      time: "۱۵ دقیقه", 
      difficulty: "آسان",
      features: ["سیستم آبیاری خودکار", "جمع‌آوری محصولات", "ذخیره‌سازی هوشمند", "قابل گسترش"]
    },
    castle: {
      title: "🏰 قلعه قرون وسطایی",
      materials: [
        { name: "سنگ صیقلی", count: 1200 },
        { name: "چوب تاریک", count: 300 },
        { name: "پله سنگی", count: 180 },
        { name: "مشعل", count: 45 },
        { name: "درب آهنی", count: 6 }
      ],
      time: "۱ ساعت و ۲۰ دقیقه",
      difficulty: "سخت",
      features: ["دیوارهای دفاعی", "برج دیدبانی", "دروازه اصلی", "سالن تاج‌گذاری"]
    }
  };
  
  const structure = structures[type];
  if (structure) {
    resultDiv.classList.remove('hidden');
    
    let materialsHTML = '';
    structure.materials.forEach(material => {
      materialsHTML += `
        <div class="flex justify-between items-center p-2 rounded-lg bg-white/5">
          <span class="text-white text-sm">${material.name}</span>
          <span class="text-amber-300 font-semibold">${material.count}</span>
        </div>
      `;
    });
    
    let featuresHTML = structure.features.map(feature => 
      `<li class="text-white/80 text-sm">${feature}</li>`
    ).join('');
    
    resultDiv.innerHTML = `
      <div class="space-y-4">
        <div class="text-center">
          <div class="text-amber-300 font-bold text-xl mb-2">${structure.title}</div>
          <div class="text-white/60 text-sm">طرح تولید شده با موفقیت</div>
        </div>
        
        <div class="grid grid-cols-3 gap-3">
          <div class="premium-glass p-3 rounded-xl text-center">
            <div class="text-cyan-300 font-bold text-lg">${structure.time}</div>
            <div class="text-white/60 text-xs">زمان ساخت</div>
          </div>
          <div class="premium-glass p-3 rounded-xl text-center">
            <div class="text-emerald-300 font-bold text-lg">${structure.materials.reduce((sum, m) => sum + m.count, 0)}</div>
            <div class="text-white/60 text-xs">مواد کل</div>
          </div>
          <div class="premium-glass p-3 rounded-xl text-center">
            <div class="text-amber-300 font-bold text-lg">${structure.difficulty}</div>
            <div class="text-white/60 text-xs">سختی</div>
          </div>
        </div>
        
        <div>
          <div class="text-amber-300 font-semibold mb-2">📦 مواد مورد نیاز:</div>
          <div class="space-y-1">
            ${materialsHTML}
          </div>
        </div>
        
        <div>
          <div class="text-amber-300 font-semibold mb-2">✨ امکانات:</div>
          <ul class="space-y-1">
            ${featuresHTML}
          </ul>
        </div>
        
        <button class="w-full premium-glass bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white py-3 rounded-xl transition-all transform hover:scale-105">
          <i class="fas fa-download mr-2"></i>
          ذخیره طرح
        </button>
      </div>
    `;
    
    // آپدیت آمار
    document.getElementById('structureTime').textContent = structure.time;
    document.getElementById('structureCost').textContent = structure.materials.reduce((sum, m) => sum + m.count, 0);
    document.getElementById('structureDifficulty').textContent = structure.difficulty;
    
  } else {
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
      <div class="text-center p-4">
        <i class="fas fa-tools text-4xl text-amber-400 mb-2"></i>
        <div class="text-amber-300 font-semibold mb-2">در حال توسعه</div>
        <div class="text-white/60 text-sm">این نوع ساختار به زودی اضافه خواهد شد</div>
      </div>
    `;
  }
});

// ==================== سیستم چالش‌های روزانه پیشرفته ====================
const advancedChallenges = [
  {
    title: "معدن‌کاوی عمیق",
    description: "به عمق Y=-58 بروید و 10 الماس پیدا کنید. استفاده از پیکاکس با انچنت Fortune توصیه می‌شود.",
    difficulty: "سخت",
    reward: 150,
    category: "mining",
    estimatedTime: "۴۵ دقیقه"
  },
  {
    title: "ساخت خانه مدرن", 
    description: "یک خانه 7x7 با تمام امکانات بسازید. استفاده از دکوراسیون داخلی امتیاز اضافه دارد.",
    difficulty: "متوسط",
    reward: 100,
    category: "building",
    estimatedTime: "۳۰ دقیقه"
  },
  {
    title: "شکار موجودات",
    description: "10 زامبی، 5 اسکلت و 3 عنکبوت شکار کنید. استفاده از شمشیر با انچنت Looting توصیه می‌شود.",
    difficulty: "آسان",
    reward: 80,
    category: "combat", 
    estimatedTime: "۲۰ دقیقه"
  },
  {
    title: "کشاورزی پیشرفته",
    description: "یک مزرعه 10x10 گندم با سیستم آبیاری اتوماتیک ایجاد کنید.",
    difficulty: "آسان",
    reward: 60,
    category: "farming",
    estimatedTime: "۱۵ دقیقه"
  },
  {
    title: "اکتشاف ندر",
    description: "به ندر بروید و 4 blaze rod جمع‌آوری کنید. همراه داشتن پوشن Fire Resistance ضروری است.",
    difficulty: "سخت", 
    reward: 200,
    category: "exploration",
    estimatedTime: "۱ ساعت"
  },
  {
    title: "سیستم رددستون",
    description: "یک درب اتوماتیک با pressure plate و سیستم نورپردازی بسازید.",
    difficulty: "متوسط",
    reward: 120,
    category: "redstone",
    estimatedTime: "۲۵ دقیقه"
  }
];

document.querySelector('[data-tool="challenge"]').addEventListener('click', () => {
  document.getElementById('challengeModal').classList.remove('hidden');
  loadAdvancedDailyChallenge();
});

function loadAdvancedDailyChallenge() {
  const today = new Date().toDateString();
  let dailyChallenge = localStorage.getItem('dailyChallenge');
  let challengeStats = JSON.parse(localStorage.getItem('challengeStats') || '{"completed": 0, "points": 0, "streak": 0}');
  
  if (!dailyChallenge || JSON.parse(dailyChallenge).date !== today) {
    // چالش جدید برای امروز
    const randomChallenge = advancedChallenges[Math.floor(Math.random() * advancedChallenges.length)];
    dailyChallenge = {
      date: today,
      challenge: randomChallenge,
      completed: false,
      progress: 0,
      started: false
    };
    localStorage.setItem('dailyChallenge', JSON.stringify(dailyChallenge));
  } else {
    dailyChallenge = JSON.parse(dailyChallenge);
  }
  
  displayAdvancedChallenge(dailyChallenge, challengeStats);
}

function displayAdvancedChallenge(data, stats) {
  const challenge = data.challenge;
  
  // آپدیت اطلاعات چالش
  document.getElementById('challengeTitle').textContent = challenge.title;
  document.getElementById('challengeDescription').textContent = challenge.description;
  document.getElementById('challengeDifficulty').innerHTML = `
    <i class="fas fa-signal"></i>
    سطح: ${challenge.difficulty}
  `;
  document.getElementById('challengeReward').innerHTML = `
    <i class="fas fa-trophy"></i>
    ${challenge.reward} امتیاز
  `;
  
  // آپدیت آمار
  document.getElementById('completedChallenges').textContent = stats.completed;
  document.getElementById('totalPoints').textContent = stats.points;
  document.getElementById('streakDays').textContent = stats.streak;
  
  const progressDiv = document.getElementById('challengeProgress');
  const progressBar = document.getElementById('progressBar');
  const progressPercent = document.getElementById('progressPercent');
  const progressText = document.getElementById('progressText');
  
  if (data.completed) {
    document.getElementById('startChallenge').innerHTML = `
      <i class="fas fa-check"></i>
      تکمیل شده
    `;
    document.getElementById('startChallenge').classList.add('bg-emerald-500/20', 'text-emerald-300');
    document.getElementById('startChallenge').classList.remove('bg-gradient-to-r', 'from-cyan-500', 'to-blue-600');
    
    progressDiv.classList.remove('hidden');
    progressBar.style.width = '100%';
    progressPercent.textContent = '100%';
    progressText.textContent = 'چالش با موفقیت تکمیل شد! 🎉';
    
  } else if (data.started) {
    document.getElementById('startChallenge').innerHTML = `
      <i class="fas fa-play"></i>
      ادامه چالش
    `;
    
    if (data.progress > 0) {
      progressDiv.classList.remove('hidden');
      progressBar.style.width = `${data.progress}%`;
      progressPercent.textContent = `${data.progress}%`;
      progressText.textContent = getProgressText(data.progress);
    }
  } else {
    document.getElementById('startChallenge').innerHTML = `
      <i class="fas fa-play"></i>
      شروع چالش
    `;
    document.getElementById('startChallenge').classList.remove('bg-emerald-500/20', 'text-emerald-300');
    document.getElementById('startChallenge').classList.add('bg-gradient-to-r', 'from-cyan-500', 'to-blue-600');
    progressDiv.classList.add('hidden');
  }
}

function getProgressText(progress) {
  if (progress < 25) return 'شروع خوبی داشتید! 💪';
  if (progress < 50) return 'ادامه دهید، عالی پیش می‌روید! 🔥';
  if (progress < 75) return 'نزدیک به پایان هستید! 🎯';
  return 'در آستانه تکمیل! ⭐';
}
document.getElementById('startChallenge').addEventListener('click', function() {
  const today = new Date().toDateString();
  let dailyChallenge = JSON.parse(localStorage.getItem('dailyChallenge'));
  let challengeStats = JSON.parse(localStorage.getItem('challengeStats') || '{"completed": 0, "points": 0, "streak": 0}');
  
  if (dailyChallenge && dailyChallenge.date === today && !dailyChallenge.completed) {
    if (!dailyChallenge.started) {
      // شروع چالش جدید
      dailyChallenge.started = true;
      dailyChallenge.progress = 0;
      showNotification(`چالش "${dailyChallenge.challenge.title}" شروع شد!`, 'success');
    }
    
    // افزایش پیشرفت
    const progressIncrement = Math.floor(Math.random() * 20) + 10; // 10-30%
    dailyChallenge.progress = Math.min(dailyChallenge.progress + progressIncrement, 100);
    
    if (dailyChallenge.progress === 100) {
      // تکمیل چالش
      dailyChallenge.completed = true;
      challengeStats.completed++;
      challengeStats.points += dailyChallenge.challenge.reward;
      challengeStats.streak++;
      
      showNotification(
        `🎉 چالش "${dailyChallenge.challenge.title}" تکمیل شد! ${dailyChallenge.challenge.reward} امتیاز دریافت کردید.`,
        'success'
      );
    }
    
    localStorage.setItem('dailyChallenge', JSON.stringify(dailyChallenge));
    localStorage.setItem('challengeStats', JSON.stringify(challengeStats));
    displayAdvancedChallenge(dailyChallenge, challengeStats);
  }
});

document.getElementById('newChallenge').addEventListener('click', function() {
  // فقط اگر چالش امروز تکمیل شده باشد می‌توان چالش جدید گرفت
  const today = new Date().toDateString();
  let dailyChallenge = JSON.parse(localStorage.getItem('dailyChallenge'));
  
  if (dailyChallenge && dailyChallenge.date === today && dailyChallenge.completed) {
    localStorage.removeItem('dailyChallenge');
    loadAdvancedDailyChallenge();
    showNotification('چالش جدید تولید شد!', 'success');
  } else {
    showNotification('لطفاً ابتدا چالش امروز را تکمیل کنید.', 'warning');
  }
});

// ==================== سیستم دفترچه یادداشت پیشرفته ====================
document.querySelector('[data-tool="notebook"]').addEventListener('click', () => {
  document.getElementById('notebookModal').classList.remove('hidden');
  loadAdvancedNotes();
});

function loadAdvancedNotes() {
  try {
    const notes = JSON.parse(localStorage.getItem('minecraft_notes') || '[]');
    const notesList = document.getElementById('notesList');
    
    // آپدیت آمار
    updateNotesStats(notes);
    
    notesList.innerHTML = '';
    
    if (notes.length === 0) {
      notesList.innerHTML = `
        <div class="text-center p-8">
          <i class="fas fa-book-open text-4xl text-white/30 mb-3"></i>
          <div class="text-white/50 font-semibold">هنوز یادداشتی ندارید</div>
          <div class="text-white/30 text-sm mt-1">اولین یادداشت خود را ایجاد کنید!</div>
        </div>
      `;
      return;
    }
    
    // نمایش یادداشت‌ها به ترتیب تاریخ (جدیدترین اول)
    notes.reverse().forEach((note, index) => {
      const noteElement = document.createElement('div');
      noteElement.className = 'premium-glass p-4 rounded-xl border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300';
      noteElement.innerHTML = `
        <div class="flex justify-between items-start mb-3">
          <div class="flex items-center gap-2">
            <span class="text-emerald-300 text-lg">${getCategoryIcon(note.category)}</span>
            <h4 class="text-white font-semibold">${note.title}</h4>
          </div>
          <div class="flex gap-1">
            <button class="text-blue-300 hover:text-blue-100 p-1 transition-colors edit-note" data-index="${notes.length - 1 - index}">
              <i class="fas fa-edit text-xs"></i>
            </button>
            <button class="text-rose-300 hover:text-rose-100 p-1 transition-colors delete-note" data-index="${notes.length - 1 - index}">
              <i class="fas fa-trash text-xs"></i>
            </button>
          </div>
        </div>
        
        <p class="text-white/80 text-sm mb-3 line-clamp-3">${note.content}</p>
        
        <div class="flex justify-between items-center text-xs">
          <span class="text-white/50">${note.date}</span>
          <span class="text-emerald-300/70">${getCategoryName(note.category)}</span>
        </div>
      `;
      notesList.appendChild(noteElement);
    });
    
    // اضافه کردن event listener برای دکمه‌ها
    document.querySelectorAll('.delete-note').forEach(btn => {
      btn.addEventListener('click', function() {
        const index = parseInt(this.getAttribute('data-index'));
        deleteAdvancedNote(index);
      });
    });
    
    document.querySelectorAll('.edit-note').forEach(btn => {
      btn.addEventListener('click', function() {
        const index = parseInt(this.getAttribute('data-index'));
        editAdvancedNote(index);
      });
    });
    
  } catch (error) {
    console.error('خطا در بارگذاری یادداشت‌ها:', error);
    showNotification('خطا در بارگذاری یادداشت‌ها', 'error');
  }
}

function updateNotesStats(notes) {
  const today = new Date().toDateString().split('T')[0];
  const todayNotes = notes.filter(note => note.date.includes(today)).length;
  const totalNotes = notes.length;
  
  document.getElementById('totalNotes').textContent = totalNotes;
  document.getElementById('todayNotes').textContent = todayNotes;
  
  if (notes.length > 0) {
    const lastNote = notes[notes.length - 1];
    document.getElementById('lastEdit').textContent = lastNote.date;
  } else {
    document.getElementById('lastEdit').textContent = '-';
  }
}

function getCategoryIcon(category) {
  const icons = {
    general: '📝',
    builds: '🏗️',
    redstone: '🔴',
    farms: '🚜',
    resources: '💎',
    ideas: '💡'
  };
  return icons[category] || '📝';
}

function getCategoryName(category) {
  const names = {
    general: 'عمومی',
    builds: 'ساخت‌وساز',
    redstone: 'رددستون',
    farms: 'مزرعه',
    resources: 'منابع',
    ideas: 'ایده'
  };
  return names[category] || 'عمومی';
}

document.getElementById('addNote').addEventListener('click', function() {
  const title = document.getElementById('noteTitle').value.trim();
  const content = document.getElementById('noteContent').value.trim();
  const category = document.getElementById('noteCategory').value;
  
  if (title && content) {
    try {
      const notes = JSON.parse(localStorage.getItem('minecraft_notes') || '[]');
      const newNote = {
        title: title,
        content: content,
        category: category,
        date: new Date().toLocaleString('fa-IR'),
        id: Date.now()
      };
      
      notes.push(newNote);
      localStorage.setItem('minecraft_notes', JSON.stringify(notes));
      
      // پاک کردن فیلدها
      document.getElementById('noteTitle').value = '';
      document.getElementById('noteContent').value = '';
      
      // ریلود لیست
      loadAdvancedNotes();
      showNotification('یادداشت با موفقیت ذخیره شد', 'success');
      
    } catch (error) {
      showNotification('خطا در ذخیره یادداشت', 'error');
    }
  } else {
    showNotification('لطفاً عنوان و متن یادداشت را وارد کنید', 'warning');
  }
});

function deleteAdvancedNote(index) {
  if (confirm('آیا از حذف این یادداشت مطمئن هستید؟')) {
    try {
      const notes = JSON.parse(localStorage.getItem('minecraft_notes') || '[]');
      notes.splice(index, 1);
      localStorage.setItem('minecraft_notes', JSON.stringify(notes));
      loadAdvancedNotes();
      showNotification('یادداشت حذف شد', 'success');
    } catch (error) {
      showNotification('خطا در حذف یادداشت', 'error');
    }
  }
}

function editAdvancedNote(index) {
  try {
    const notes = JSON.parse(localStorage.getItem('minecraft_notes') || '[]');
    const note = notes[index];
    
    // پر کردن فیلدها با داده‌های یادداشت
    document.getElementById('noteTitle').value = note.title;
    document.getElementById('noteContent').value = note.content;
    document.getElementById('noteCategory').value = note.category;
    
    showNotification('یادداشت برای ویرایش آماده است', 'info');
  } catch (error) {
    showNotification('خطا در ویرایش یادداشت', 'error');
  }
}
// ==================== سیستم آزمون حرفه‌ای ====================
const advancedQuizQuestions = [
  {
    question: "الماس در کدام لول یافت می‌شود؟",
    options: ["Y=5 تا Y=12", "Y=15 تا Y=30", "Y=30 تا Y=45", "Y=45 تا Y=60"],
    correct: 0,
    explanation: "الماس در لول‌های 5 تا 12 با بیشترین فراوانی در لول -59 یافت می‌شود."
  },
  {
    question: "کدام ابزار برای استخراج ابسیدین لازم است؟",
    options: ["پیکاکس چوبی", "پیکاکس آهنی", "پیکاکس طلایی", "پیکاکس الماسی"],
    correct: 3,
    explanation: "ابسیدین فقط با پیکاکس الماسی یا ندرایتی قابل استخراج است."
  },
  {
    question: "چند بلوک برای ساخت پورتال ندر نیاز است؟",
    options: ["8 بلوک", "10 بلوک", "12 بلوک", "14 بلوک"],
    correct: 1,
    explanation: "پورتال ندر حداقل به 10 بلوک ابسیدین (4x5 بدون گوشه‌ها) نیاز دارد."
  },
  {
    question: "کدام انچنت برای افزایش دوام ابزار استفاده می‌شود؟",
    options: ["Sharpness", "Efficiency", "Unbreaking", "Fortune"],
    correct: 2,
    explanation: "انچنت Unbreaking شانس مصرف نشدن دوام ابزار را افزایش می‌دهد."
  },
  {
    question: "برای درمان زامبی ویلیجر به چه چیزی نیاز است؟",
    options: ["سیب طلایی", "پوشن Weakness", "هردو مورد", "هیچکدام"],
    correct: 2,
    explanation: "ابتدا پوشن Weakness بزنید، سپس سیب طلایی به او بدهید."
  },
  {
    question: "حداکثر چند کتابخانه برای میز انچنت مؤثر است؟",
    options: ["10 کتابخانه", "15 کتابخانه", "20 کتابخانه", "25 کتابخانه"],
    correct: 1,
    explanation: "15 کتابخانه حداکثر سطح انچنت (سطح 30) را ممکن می‌سازد."
  },
  {
    question: "کدام باس اصلی ماینکرفت سخت‌تر است؟",
    options: ["Ender Dragon", "Wither", "هر دو یکسان", "بستگی به شرایط دارد"],
    correct: 3,
    explanation: "در فضای باز Ender Dragon سخت‌تر است، در فضای بسته Wither سخت‌تر است."
  },
  {
    question: "انچنت Mending چه کاری انجام می‌دهد؟",
    options: ["تعمیر ابزار با تجربه", "افزایش آسیب", "کاهش مصرف دوام", "افزایش سرعت"],
    correct: 0,
    explanation: "Mending ابزار را با تجربه‌ای که جمع می‌کنید تعمیر می‌کند."
  }
];

let currentQuestionIndex = 0;
let quizScore = 0;
let userAnswers = [];

document.querySelector('[data-tool="quiz"]').addEventListener('click', () => {
  document.getElementById('quizModal').classList.remove('hidden');
  startAdvancedQuiz();
});

function startAdvancedQuiz() {
  currentQuestionIndex = 0;
  quizScore = 0;
  userAnswers = [];
  showAdvancedQuestion();
  updateQuizProgress();
}

function showAdvancedQuestion() {
  const question = advancedQuizQuestions[currentQuestionIndex];
  
  document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
  document.getElementById('totalQuestions').textContent = advancedQuizQuestions.length;
  document.getElementById('currentScore').textContent = quizScore;
  document.getElementById('quizQuestion').textContent = question.question;
  
  const optionsDiv = document.getElementById('quizOptions');
  optionsDiv.innerHTML = '';
  
  question.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.className = 'premium-glass text-white p-4 rounded-xl hover:bg-white/10 transition-all duration-300 text-right quiz-option transform hover:scale-105';
    button.innerHTML = `
      <div class="flex items-center justify-between">
        <span>${option}</span>
        <div class="w-6 h-6 rounded-full border-2 border-white/30 flex items-center justify-center text-xs">
          ${String.fromCharCode(65 + index)}
        </div>
      </div>
    `;
    button.setAttribute('data-index', index);
    optionsDiv.appendChild(button);
  });
  
  document.getElementById('quizResult').classList.add('hidden');
  document.getElementById('nextQuestion').classList.add('hidden');
  
  // اضافه کردن event listener برای گزینه‌ها
  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', function() {
      checkAdvancedAnswer(parseInt(this.getAttribute('data-index')));
    });
  });
}

function checkAdvancedAnswer(selectedIndex) {
  const question = advancedQuizQuestions[currentQuestionIndex];
  const options = document.querySelectorAll('.quiz-option');
  const isCorrect = selectedIndex === question.correct;
  
  // ذخیره پاسخ کاربر
  userAnswers.push({
    question: question.question,
    userAnswer: question.options[selectedIndex],
    correctAnswer: question.options[question.correct],
    isCorrect: isCorrect,
    explanation: question.explanation
  });
  
  // هایلایت گزینه‌ها
  options.forEach((btn, index) => {
    if (index === question.correct) {
      btn.classList.add('bg-emerald-500/20', 'border-emerald-500/50', 'text-emerald-300');
    } else if (index === selectedIndex) {
      btn.classList.add('bg-rose-500/20', 'border-rose-500/50', 'text-rose-300');
    }
    btn.disabled = true;
  });
  
  if (isCorrect) {
    quizScore++;
    showNotification('پاسخ صحیح! 🎉', 'success');
  } else {
    showNotification('پاسخ نادرست! ❌', 'error');
  }
  
  document.getElementById('currentScore').textContent = quizScore;
  document.getElementById('nextQuestion').classList.remove('hidden');
}

function updateQuizProgress() {
  const progress = ((currentQuestionIndex + 1) / advancedQuizQuestions.length) * 100;
  // می‌توانید اینجا یک progress bar اضافه کنید
}

document.getElementById('nextQuestion').addEventListener('click', function() {
  currentQuestionIndex++;
  if (currentQuestionIndex < advancedQuizQuestions.length) {
    showAdvancedQuestion();
    updateQuizProgress();
  } else {
    showAdvancedQuizResult();
  }
});

function showAdvancedQuizResult() {
  const percentage = Math.floor((quizScore / advancedQuizQuestions.length) * 100);
  
  document.getElementById('quizQuestion').classList.add('hidden');
  document.getElementById('quizOptions').classList.add('hidden');
  document.getElementById('nextQuestion').classList.add('hidden');
  
  const resultDiv = document.getElementById('quizResult');
  resultDiv.classList.remove('hidden');
  
  let message = '';
  let icon = '';
  
  if (percentage >= 90) {
    message = 'عالی! شما یک استاد ماینکرفت هستید! 🏆';
    icon = 'fa-trophy text-amber-400';
  } else if (percentage >= 70) {
    message = 'خیلی خوب! دانش بالایی دارید. 💪';
    icon = 'fa-star text-yellow-400';
  } else if (percentage >= 50) {
    message = 'قابل قبول! نیاز به تمرین بیشتر دارید. 📚';
    icon = 'fa-graduation-cap text-blue-400';
  } else {
    message = 'نیاز به مطالعه بیشتر دارید. ادامه دهید! 🔥';
    icon = 'fa-fire text-orange-400';
  }
  
  document.getElementById('quizScore').innerHTML = `
    <i class="fas ${icon} text-4xl mb-2"></i>
    <div>امتیاز شما: ${quizScore} از ${advancedQuizQuestions.length}</div>
    <div class="text-2xl font-bold mt-1">${percentage}%</div>
  `;
  
  document.getElementById('quizMessage').textContent = message;
  
  // نمایش خلاصه پاسخ‌ها
  let summaryHTML = '<div class="mt-4 text-left">';
  userAnswers.forEach((answer, index) => {
    summaryHTML += `
      <div class="premium-glass p-3 rounded-lg mb-2 text-sm">
        <div class="font-semibold mb-1">سوال ${index + 1}: ${answer.question}</div>
        <div class="${answer.isCorrect ? 'text-emerald-300' : 'text-rose-300'} mb-1">
          ${answer.isCorrect ? '✓' : '✗'} پاسخ شما: ${answer.userAnswer}
        </div>
        ${!answer.isCorrect ? `<div class="text-cyan-300 mb-1">پاسخ صحیح: ${answer.correctAnswer}</div>` : ''}
        <div class="text-white/60 text-xs">${answer.explanation}</div>
      </div>
    `;
  });
  summaryHTML += '</div>';
  
  document.getElementById('quizMessage').insertAdjacentHTML('afterend', summaryHTML);
}

document.getElementById('restartQuiz').addEventListener('click', startAdvancedQuiz);
// ==================== سیستم آمار پیشرفته ====================
document.getElementById('statsToggle').addEventListener('click', () => {
  document.getElementById('statsPanel').classList.toggle('hidden');
  if (!document.getElementById('statsPanel').classList.contains('hidden')) {
    loadAdvancedStats();
  }
});

function loadAdvancedStats() {
  try {
    const history = JSON.parse(localStorage.getItem('minecraft_chat_history') || '[]');
    const notes = JSON.parse(localStorage.getItem('minecraft_notes') || '[]');
    const challengeStats = JSON.parse(localStorage.getItem('challengeStats') || '{"completed": 0, "points": 0, "streak": 0}');
    
    const userMessages = history.filter(msg => msg.isUser).length;
    const botMessages = history.filter(msg => !msg.isUser).length;
    const totalMessages = history.length;
    
    // تحلیل پیشرفته
    const activityByHour = analyzeActivityByHour(history);
    const popularCategories = analyzePopularCategories(history);
    const conversationLength = analyzeConversationLength(history);
    
    document.getElementById('statsContent').innerHTML = `
      <div class="space-y-4">
        <!-- آمار کلی -->
        <div class="premium-glass p-4 rounded-2xl border border-green-500/20">
          <h4 class="text-green-300 font-bold mb-3 flex items-center gap-2">
            <i class="fas fa-chart-bar"></i>
            آمار کلی فعالیت
          </h4>
          <div class="grid grid-cols-2 gap-3 text-sm">
            <div class="text-center">
              <div class="text-cyan-300 font-bold text-lg">${totalMessages}</div>
              <div class="text-white/60">کل پیام‌ها</div>
            </div>
            <div class="text-center">
              <div class="text-blue-300 font-bold text-lg">${userMessages}</div>
              <div class="text-white/60">پیام‌های شما</div>
            </div>
            <div class="text-center">
              <div class="text-emerald-300 font-bold text-lg">${notes.length}</div>
              <div class="text-white/60">یادداشت‌ها</div>
            </div>
            <div class="text-center">
              <div class="text-amber-300 font-bold text-lg">${challengeStats.completed}</div>
              <div class="text-white/60">چالش‌ها</div>
            </div>
          </div>
        </div>
        
        <!-- فعالیت زمانی -->
        <div class="premium-glass p-4 rounded-2xl border border-blue-500/20">
          <h4 class="text-blue-300 font-bold mb-3 flex items-center gap-2">
            <i class="fas fa-clock"></i>
            الگوی فعالیت
          </h4>
          <div class="text-white text-sm">
            ${getActivityPattern(activityByHour)}
          </div>
        </div>
        
        <!-- دسته‌بندی‌های محبوب -->
        <div class="premium-glass p-4 rounded-2xl border border-purple-500/20">
          <h4 class="text-purple-300 font-bold mb-3 flex items-center gap-2">
            <i class="fas fa-tags"></i>
            علاقه‌مندی‌ها
          </h4>
          <div class="space-y-2">
            ${popularCategories.map(cat => `
              <div class="flex justify-between items-center">
                <span class="text-white text-sm">${getCategoryName(cat.category)}</span>
                <span class="text-purple-300 text-sm">${cat.count} بار</span>
              </div>
            `).join('')}
          </div>
        </div>
        
        <!-- امتیازات -->
        <div class="premium-glass p-4 rounded-2xl border border-amber-500/20">
          <h4 class="text-amber-300 font-bold mb-3 flex items-center gap-2">
            <i class="fas fa-trophy"></i>
            دستاوردها
          </h4>
          <div class="space-y-2 text-sm">
            <div class="flex justify-between">
              <span class="text-white">امتیاز کل:</span>
              <span class="text-amber-300">${challengeStats.points}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-white">چالش‌های تکمیل شده:</span>
              <span class="text-amber-300">${challengeStats.completed}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-white">روزهای متوالی:</span>
              <span class="text-amber-300">${challengeStats.streak}</span>
            </div>
          </div>
        </div>
      </div>
    `;
    
  } catch (error) {
    console.error('خطا در بارگذاری آمار:', error);
    document.getElementById('statsContent').innerHTML = `
      <div class="text-center p-4 text-white/60">
        <i class="fas fa-exclamation-triangle text-2xl mb-2"></i>
        <div>خطا در بارگذاری آمار</div>
      </div>
    `;
  }
}

function analyzeActivityByHour(history) {
  const hours = Array(24).fill(0);
  history.forEach(msg => {
    const hour = new Date(msg.id).getHours();
    hours[hour]++;
  });
  return hours;
}

function analyzePopularCategories(history) {
  const userMessages = history.filter(msg => msg.isUser);
  const categoryCount = {};
  
  userMessages.forEach(msg => {
    categoryCount[msg.category] = (categoryCount[msg.category] || 0) + 1;
  });
  
  return Object.entries(categoryCount)
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
}

function analyzeConversationLength(history) {
  const conversations = [];
  let currentConversation = [];
  
  history.forEach(msg => {
    if (msg.isUser) {
      if (currentConversation.length > 0) {
        conversations.push(currentConversation);
        currentConversation = [];
      }
    }
    currentConversation.push(msg);
  });
  
  if (currentConversation.length > 0) {
    conversations.push(currentConversation);
  }
  
  const lengths = conversations.map(conv => conv.length);
  return lengths.length > 0 ? 
    Math.round(lengths.reduce((a, b) => a + b) / lengths.length) : 0;
}

function getActivityPattern(activityByHour) {
  const maxActivity = Math.max(...activityByHour);
  const peakHour = activityByHour.indexOf(maxActivity);
  
  if (maxActivity === 0) {
    return 'هنوز الگوی فعالیتی شناسایی نشده است';
  }
  
  const timeLabel = peakHour < 12 ? 
    `${peakHour} صبح` : 
    peakHour === 12 ? 'ظهر' : `${peakHour - 12} عصر`;
  
  return `شما بیشتر در ساعت ${timeLabel} فعال هستید (${maxActivity} پیام)`;
}

// ==================== راه‌اندازی اولیه پیشرفته ====================
document.addEventListener('DOMContentLoaded', function() {
  console.log('🎮 ربات ماینکرفت حرفه‌ای در حال راه‌اندازی...');
  
  // راه‌اندازی سیستم‌ها
  initParticles();
  initTooltips();
  loadHistory();
  updateHistoryStats();
  
  // بارگذاری تنظیمات ذخیره شده
  loadSavedSettings();
  
  // نمایش پیام خوشامدگویی
  setTimeout(() => {
    const welcomeMessage = createMessageElement(
      'سلام! من ربات متخصص ماینکرفت هستم. 🤖\n\n' +
      'می‌تونم در مورد هر جنبه‌ای از بازی بهت کمک کنم:\n' +
      '• پیدا کردن منابع 💎\n' + 
      '• ساخت سازه‌های پیشرفته 🏗️\n' +
      '• سیستم انچنت و رددستون ✨\n' +
      '• راهنمای مبارزه با باس‌ها 🐉\n\n' +
      'از منوی ابزارها می‌تونی از امکانات پیشرفته استفاده کنی! 🚀',
      'left'
    );
    chatbox.appendChild(welcomeMessage);
    chatbox.scrollTop = chatbox.scrollHeight;
  }, 1000);
  
  // راه‌اندازی سیستم مدیریت پنل‌ها
  initAdvancedPanelSystem();
  
  console.log('✅ ربات ماینکرفت حرفه‌ای با موفقیت راه‌اندازی شد!');
});
// ==================== سیستم مدیریت پنل‌های پیشرفته ====================
function initAdvancedPanelSystem() {
  const panels = {
    'historyToggle': 'historyPanel',
    'toolsToggle': 'toolsPanel', 
    'statsToggle': 'statsPanel',
    'languageToggle': 'languagePanel'
  };

  // مخفی کردن اولیه همه پنل‌ها
  Object.values(panels).forEach(panelId => {
    const panel = document.getElementById(panelId);
    if (panel) panel.classList.add('hidden');
  });

  // اضافه کردن event listenerها
  Object.entries(panels).forEach(([toggleId, panelId]) => {
    const toggle = document.getElementById(toggleId);
    const panel = document.getElementById(panelId);
    
    if (toggle && panel) {
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleAdvancedPanel(panelId);
      });
      
      // جلوگیری از بستن پنل وقتی روی خود پنل کلیک می‌شود
      panel.addEventListener('click', (e) => {
        e.stopPropagation();
      });
    }
  });

  // بستن پنل‌ها با کلیک بیرون
  document.addEventListener('click', () => {
    hideAllAdvancedPanels();
  });

  // کلیدهای میانبر
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
      switch(e.key) {
        case 'h':
          e.preventDefault();
          toggleAdvancedPanel('historyPanel');
          break;
        case 't':
          e.preventDefault();
          toggleAdvancedPanel('toolsPanel');
          break;
        case 's':
          e.preventDefault();
          toggleAdvancedPanel('statsPanel');
          break;
        case 'l':
          e.preventDefault();
          toggleAdvancedPanel('languagePanel');
          break;
      }
    }
    
    if (e.key === 'Escape') {
      hideAllAdvancedPanels();
      hideAllModals();
    }
  });
}

function toggleAdvancedPanel(panelId) {
  const panel = document.getElementById(panelId);
  const isHidden = panel.classList.contains('hidden');
  
  // مخفی کردن همه پنل‌ها
  hideAllAdvancedPanels();
  
  // نمایش پنل جاری اگر مخفی بود
  if (isHidden) {
    panel.classList.remove('hidden');
    panel.style.animation = 'slideInUp 0.3s ease-out';
    
    // بارگذاری محتوای خاص هر پنل
    switch(panelId) {
      case 'historyPanel':
        loadHistory();
        break;
      case 'statsPanel':
        loadAdvancedStats();
        break;
      case 'toolsPanel':
        // محتوای از قبل لود شده
        break;
    }
  }
}

function hideAllAdvancedPanels() {
  const panels = ['historyPanel', 'toolsPanel', 'statsPanel', 'languagePanel'];
  panels.forEach(panelId => {
    const panel = document.getElementById(panelId);
    if (panel) panel.classList.add('hidden');
  });
}

function hideAllModals() {
  document.querySelectorAll('.fixed').forEach(modal => {
    if (modal.id !== 'notificationContainer' && !modal.id.includes('particles')) {
      modal.classList.add('hidden');
    }
  });
}

// ==================== مدیریت مودال‌ها ====================
function initAdvancedModals() {
  // فعال‌سازی کلیه ابزارها
  document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const tool = this.getAttribute('data-tool');
      const modal = document.getElementById(tool + 'Modal');
      if (modal) {
        hideAllModals();
        modal.classList.remove('hidden');
      }
      // بستن پنل ابزارها
      document.getElementById('toolsPanel').classList.add('hidden');
    });
  });
  
  // مخفی کردن مودال‌ها با کلیک خارج
  document.querySelectorAll('.fixed').forEach(modal => {
    if (modal.id !== 'notificationContainer' && !modal.id.includes('particles')) {
      modal.addEventListener('click', function(e) {
        if (e.target === this) {
          this.classList.add('hidden');
        }
      });
    }
  });
  
  // بستن مودال‌ها
  document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.target.closest('.fixed').classList.add('hidden');
    });
  });
}

// ==================== سیستم پاسخ‌های سریع پیشرفته ====================
function initQuickReplies() {
  document.querySelectorAll('.quick-reply-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const question = this.getAttribute('data-question');
      messageInput.value = question;
      messageInput.focus();
      
      // افکت بصری
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });
}

// ==================== تنظیمات سایز فونت پیشرفته ====================
function initFontSizeControls() {
  let currentFontSize = 16;
  
  document.getElementById('fontSizeUp').addEventListener('click', function() {
    if (currentFontSize < 20) {
      currentFontSize++;
      updateFontSize();
      showNotification(`سایز فونت افزایش یافت: ${currentFontSize}px`, 'success');
    }
  });
  
  document.getElementById('fontSizeDown').addEventListener('click', function() {
    if (currentFontSize > 12) {
      currentFontSize--;
      updateFontSize();
      showNotification(`سایز فونت کاهش یافت: ${currentFontSize}px`, 'success');
    }
  });
  
  function updateFontSize() {
    chatbox.style.fontSize = `${currentFontSize}px`;
    document.getElementById('messageInput').style.fontSize = `${currentFontSize}px`;
    localStorage.setItem('preferred-font-size', currentFontSize);
  }
  
  // بارگذاری سایز فونت ذخیره شده
  const savedFontSize = localStorage.getItem('preferred-font-size');
  if (savedFontSize) {
    currentFontSize = parseInt(savedFontSize);
    updateFontSize();
  }
}

// ==================== سیستم نشانگر تایپ پیشرفته ====================
function initTypingIndicator() {
  let typingTimer;
  let isTyping = false;
  
  messageInput.addEventListener('input', () => {
    clearTimeout(typingTimer);
    
    if (messageInput.value.length > 0 && !isTyping) {
      isTyping = true;
      document.getElementById('typingIndicator').classList.remove('hidden');
      chatbox.scrollTop = chatbox.scrollHeight;
    }
    
    typingTimer = setTimeout(() => {
      isTyping = false;
      document.getElementById('typingIndicator').classList.add('hidden');
    }, 1000);
  });
}

// ==================== سیستم تنظیمات پیشرفته ====================
function loadSavedSettings() {
  // بارگذاری تم
  const savedTheme = localStorage.getItem('preferred-theme');
  if (savedTheme) {
    document.body.className = document.body.className.replace(/theme-\w+/g, '');
    document.body.classList.add(`theme-${savedTheme}`);
    
    // آپدیت دکمه‌های تم
    themeColors.forEach(btn => {
      if (btn.getAttribute('data-theme') === savedTheme) {
        btn.classList.replace('border-transparent', 'border-white');
        btn.classList.add('premium-glow');
      } else {
        btn.classList.replace('border-white', 'border-transparent');
        btn.classList.remove('premium-glow');
      }
    });
  }
  
  // بارگذاری زبان
  const savedLanguage = localStorage.getItem('preferred-language');
  if (savedLanguage && translations[savedLanguage]) {
    const t = translations[savedLanguage];
    document.querySelector('title').textContent = t.title;
    document.querySelector('h1').textContent = t.title;
    document.querySelector('.text-cyan-300').textContent = t.subtitle;
    messageInput.placeholder = t.placeholder;
    sendButton.innerHTML = `<span>${t.send}</span><i class="fas fa-paper-plane group-hover:translate-x-1 transition-transform"></i>`;
    document.documentElement.lang = savedLanguage;
    document.documentElement.dir = savedLanguage === 'ar' ? 'rtl' : savedLanguage === 'en' ? 'ltr' : 'rtl';
  }
}

// ==================== سیستم کپی به کلیپبورد ====================
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showNotification('متن با موفقیت کپی شد', 'success');
  }).catch(() => {
    showNotification('خطا در کپی کردن متن', 'error');
  });
}

// ==================== بهینه‌سازی عملکرد ====================
function initPerformanceOptimization() {
  // استفاده از Mutation Observer برای مدیریت دکمه‌ها
  const buttonObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList') {
        ensureButtonsVisible();
      }
    });
  });
  
  buttonObserver.observe(document.body, {
    childList: true,
    subtree: true
  });
  
  // مدیریت event listeners بهینه
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      ensureButtonsVisible();
    }, 250);
  });
}

// ==================== تضمین نمایش دکمه‌ها ====================
function ensureButtonsVisible() {
  const buttonIds = ['historyToggle', 'toolsToggle', 'statsToggle', 'languageToggle'];
  
  buttonIds.forEach(btnId => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.style.display = 'flex';
      btn.style.visibility = 'visible';
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'auto';
    }
  });
  
  // تضمین نمایش نوار ابزار
  const leftToolbar = document.querySelector('.fixed.top-4.left-4');
  const rightToolbar = document.querySelector('.fixed.top-4.right-4');
  
  if (leftToolbar) {
    leftToolbar.style.display = 'flex';
    leftToolbar.style.visibility = 'visible';
    leftToolbar.style.opacity = '1';
  }
  
  if (rightToolbar) {
    rightToolbar.style.display = 'flex';
    rightToolbar.style.visibility = 'visible';
    rightToolbar.style.opacity = '1';
  }
}

// ==================== راه‌اندازی نهایی ====================
document.addEventListener('DOMContentLoaded', function() {
  // راه‌اندازی تمام سیستم‌ها
  initAdvancedModals();
  initQuickReplies();
  initFontSizeControls();
  initTypingIndicator();
  initPerformanceOptimization();
  
  // راه‌اندازی سیستم پنل‌ها
  setTimeout(initAdvancedPanelSystem, 100);
  
  // نمایش وضعیت راه‌اندازی
  showNotification('سیستم با موفقیت راه‌اندازی شد! 🚀', 'success');
  
  // راه‌اندازی periodic checks
  setInterval(ensureButtonsVisible, 30000); // هر 30 ثانیه
});
// ==================== سیستم پریمیوم و ویژگی‌های ویژه ====================
document.getElementById('premiumToggle').addEventListener('click', function() {
  showPremiumFeaturesModal();
});

function showPremiumFeaturesModal() {
  const modalHTML = `
    <div class="fixed inset-0 bg-black/70 backdrop-blur-xl z-50 flex items-center justify-center p-4">
      <div class="premium-glass rounded-3xl p-6 max-w-2xl w-full border border-yellow-500/30 premium-slide-in">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-white font-bold text-xl flex items-center gap-3">
            <i class="fas fa-crown text-yellow-400 premium-float"></i>
            ویژگی‌های پریمیوم
          </h3>
          <button class="premium-glass text-white/70 hover:text-white p-2 rounded-xl transition-all transform hover:scale-110 close-premium-modal">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="space-y-6">
          <!-- ویژگی‌های پریمیوم -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="premium-glass p-4 rounded-2xl border border-yellow-500/20 text-center">
              <i class="fas fa-bolt text-yellow-400 text-2xl mb-2"></i>
              <div class="text-white font-semibold">پردازش فوق‌سریع</div>
              <div class="text-white/60 text-sm mt-1">سرعت پاسخ‌دهی ۲ برابری</div>
            </div>
            
            <div class="premium-glass p-4 rounded-2xl border border-yellow-500/20 text-center">
              <i class="fas fa-robot text-cyan-400 text-2xl mb-2"></i>
              <div class="text-white font-semibold">هوش مصنوعی پیشرفته</div>
              <div class="text-white/60 text-sm mt-1">الگوریتم‌های یادگیری عمیق</div>
            </div>
            
            <div class="premium-glass p-4 rounded-2xl border border-yellow-500/20 text-center">
              <i class="fas fa-cloud-download-alt text-blue-400 text-2xl mb-2"></i>
              <div class="text-white font-semibold">پشتیبان‌گیری ابری</div>
              <div class="text-white/60 text-sm mt-1">ذخیره‌سازی نامحدود در cloud</div>
            </div>
            
            <div class="premium-glass p-4 rounded-2xl border border-yellow-500/20 text-center">
              <i class="fas fa-mobile-alt text-green-400 text-2xl mb-2"></i>
              <div class="text-white font-semibold">اپلیکیشن موبایل</div>
              <div class="text-white/60 text-sm mt-1">دسترسی در همه دستگاه‌ها</div>
            </div>
          </div>
          
          <!-- قیمت‌گذاری -->
          <div class="premium-glass p-6 rounded-2xl border border-yellow-500/20 text-center">
            <div class="text-yellow-300 font-bold text-2xl mb-2">ماهانه ۹,۹۰۰ تومان</div>
            <div class="text-white/60 text-sm mb-4">هزینه یک فنجان قهوه برای دستیار حرفه‌ای!</div>
            
            <div class="grid grid-cols-2 gap-3">
              <button class="premium-glass bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white py-3 rounded-xl transition-all transform hover:scale-105 font-semibold">
                <i class="fas fa-crown mr-2"></i>
                فعال‌سازی پریمیوم
              </button>
              <button class="premium-glass bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white py-3 rounded-xl transition-all transform hover:scale-105 font-semibold close-premium-modal">
                شاید بعداً
              </button>
            </div>
          </div>
          
          <!-- گارانتی -->
          <div class="text-center">
            <div class="text-white/60 text-sm flex items-center justify-center gap-2">
              <i class="fas fa-shield-alt text-green-400"></i>
              گارانتی بازگشت وجه ۷ روزه
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // اضافه کردن مودال به صفحه
  const modalContainer = document.createElement('div');
  modalContainer.innerHTML = modalHTML;
  document.body.appendChild(modalContainer);
  
  // event listener برای بستن مودال
  modalContainer.querySelector('.close-premium-modal').addEventListener('click', function() {
    modalContainer.remove();
  });
  
  modalContainer.addEventListener('click', function(e) {
    if (e.target === this) {
      this.remove();
    }
  });
}

// ==================== سیستم فیدبک پیشرفته ====================
document.getElementById('feedbackBtn').addEventListener('click', function() {
  showAdvancedFeedbackModal();
});

function showAdvancedFeedbackModal() {
  const modalHTML = `
    <div class="fixed inset-0 bg-black/70 backdrop-blur-xl z-50 flex items-center justify-center p-4">
      <div class="premium-glass rounded-3xl p-6 max-w-md w-full border border-cyan-500/30 premium-slide-in">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-white font-bold text-xl flex items-center gap-3">
            <i class="fas fa-comment-dots text-cyan-400"></i>
            ارسال بازخورد
          </h3>
          <button class="premium-glass text-white/70 hover:text-white p-2 rounded-xl transition-all transform hover:scale-110 close-feedback-modal">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="space-y-4">
          <div>
            <label class="text-white text-sm font-semibold block mb-2">نوع بازخورد:</label>
            <select id="feedbackType" class="w-full premium-glass border-2 border-cyan-500/30 text-white rounded-2xl px-4 py-3 focus:outline-none focus:border-cyan-400">
              <option value="suggestion">💡 پیشنهاد</option>
              <option value="bug">🐞 گزارش مشکل</option>
              <option value="improvement">🚀 پیشنهاد بهبود</option>
              <option value="compliment">⭐ تقدیر و تشکر</option>
              <option value="other">📝 سایر</option>
            </select>
          </div>
          
          <div>
            <label class="text-white text-sm font-semibold block mb-2">عنوان:</label>
            <input type="text" id="feedbackTitle" class="w-full premium-glass border-2 border-cyan-500/30 text-white rounded-2xl px-4 py-3 focus:outline-none focus:border-cyan-400 placeholder-white/50" placeholder="عنوان مختصر...">
          </div>
          
          <div>
            <label class="text-white text-sm font-semibold block mb-2">بازخورد شما:</label>
            <textarea id="feedbackContent" class="w-full h-32 premium-glass border-2 border-cyan-500/30 text-white rounded-2xl px-4 py-3 focus:outline-none focus:border-cyan-400 placeholder-white/50 resize-none" placeholder="متن بازخورد خود را با جزئیات بنویسید..."></textarea>
          </div>
          
          <div>
            <label class="text-white text-sm font-semibold block mb-2">اولویت:</label>
            <div class="flex gap-2">
              <button class="flex-1 premium-glass text-white py-2 rounded-xl hover:bg-green-500/20 transition-colors text-sm feedback-priority" data-priority="low">کم</button>
              <button class="flex-1 premium-glass bg-amber-500/20 text-amber-300 py-2 rounded-xl transition-colors text-sm feedback-priority" data-priority="medium">متوسط</button>
              <button class="flex-1 premium-glass text-white py-2 rounded-xl hover:bg-red-500/20 transition-colors text-sm feedback-priority" data-priority="high">بالا</button>
            </div>
          </div>
          
          <div class="flex gap-3">
            <button id="submitAdvancedFeedback" class="flex-1 premium-glass bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white py-3 rounded-2xl transition-all transform hover:scale-105 font-semibold">
              <i class="fas fa-paper-plane mr-2"></i>
              ارسال بازخورد
            </button>
            <button class="flex-1 premium-glass bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white py-3 rounded-2xl transition-all transform hover:scale-105 font-semibold close-feedback-modal">
              انصراف
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  const modalContainer = document.createElement('div');
  modalContainer.innerHTML = modalHTML;
  document.body.appendChild(modalContainer);
  
  // مدیریت اولویت‌ها
  modalContainer.querySelectorAll('.feedback-priority').forEach(btn => {
    btn.addEventListener('click', function() {
      modalContainer.querySelectorAll('.feedback-priority').forEach(b => {
        b.classList.remove('bg-amber-500/20', 'text-amber-300');
        b.classList.add('text-white', 'hover:bg-green-500/20');
      });
      this.classList.add('bg-amber-500/20', 'text-amber-300');
      this.classList.remove('hover:bg-green-500/20');
    });
  });
  
  // ارسال فیدبک
  modalContainer.querySelector('#submitAdvancedFeedback').addEventListener('click', function() {
    const type = modalContainer.querySelector('#feedbackType').value;
    const title = modalContainer.querySelector('#feedbackTitle').value.trim();
    const content = modalContainer.querySelector('#feedbackContent').value.trim();
    const priority = modalContainer.querySelector('.feedback-priority.bg-amber-500/20')?.getAttribute('data-priority') || 'medium';
    
    if (title && content) {
      submitAdvancedFeedback({ type, title, content, priority });
      modalContainer.remove();
    } else {
      showNotification('لطفاً عنوان و متن بازخورد را وارد کنید', 'warning');
    }
  });
  
  // بستن مودال
  modalContainer.querySelector('.close-feedback-modal').addEventListener('click', function() {
    modalContainer.remove();
  });
  
  modalContainer.addEventListener('click', function(e) {
    if (e.target === this) {
      this.remove();
    }
  });
}

function submitAdvancedFeedback(feedback) {
  try {
    const feedbacks = JSON.parse(localStorage.getItem('minecraft_feedbacks') || '[]');
    const advancedFeedback = {
      ...feedback,
      date: new Date().toISOString(),
      id: Date.now(),
      status: 'new'
    };
    
    feedbacks.push(advancedFeedback);
    localStorage.setItem('minecraft_feedbacks', JSON.stringify(feedbacks));
    
    showNotification('بازخورد شما با موفقیت ثبت شد. با تشکر از مشارکت شما! 💚', 'success');
    
    // شبیه‌سازی ارسال به سرور
    setTimeout(() => {
      showNotification('بازخورد شما توسط تیم پشتیبانی بررسی خواهد شد', 'info');
    }, 2000);
    
  } catch (error) {
    showNotification('خطا در ثبت بازخورد', 'error');
  }
}
// ==================== سیستم دستیار صوتی ====================
function initVoiceAssistant() {
  // بررسی پشتیبانی مرورگر از Web Speech API
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'fa-IR';
    
    const voiceButton = document.createElement('button');
    voiceButton.className = 'premium-glass text-white p-3 rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:scale-110 tooltip';
    voiceButton.innerHTML = '<i class="fas fa-microphone"></i>';
    voiceButton.setAttribute('data-tooltip', 'دستیار صوتی');
    
    // اضافه کردن دکمه به نوار ابزار
    const leftToolbar = document.querySelector('.fixed.top-4.left-4');
    leftToolbar.appendChild(voiceButton);
    
    voiceButton.addEventListener('click', function() {
      if (voiceButton.classList.contains('recording')) {
        recognition.stop();
        voiceButton.classList.remove('recording', 'text-red-400');
        voiceButton.classList.add('text-white');
        showNotification('ضبط صدا متوقف شد', 'info');
      } else {
        recognition.start();
        voiceButton.classList.add('recording', 'text-red-400');
        voiceButton.classList.remove('text-white');
        showNotification('در حال گوش دادن... صحبت کنید', 'info');
      }
    });
    
    recognition.onresult = function(event) {
      const transcript = event.results[0][0].transcript;
      messageInput.value = transcript;
      voiceButton.classList.remove('recording', 'text-red-400');
      voiceButton.classList.add('text-white');
      showNotification(`متن تشخیص داده شده: "${transcript}"`, 'success');
    };
    
    recognition.onerror = function(event) {
      console.error('خطا در تشخیص صوت:', event.error);
      voiceButton.classList.remove('recording', 'text-red-400');
      voiceButton.classList.add('text-white');
      showNotification('خطا در تشخیص صوت', 'error');
    };
    
    recognition.onend = function() {
      voiceButton.classList.remove('recording', 'text-red-400');
      voiceButton.classList.add('text-white');
    };
    
  } else {
    console.log('مرورگر شما از تشخیص گفتار پشتیبانی نمی‌کند');
  }
}

// ==================== سیستم اشتراک‌گذاری ====================
function initSharingSystem() {
  const shareButton = document.createElement('button');
  shareButton.className = 'premium-glass text-white p-3 rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:scale-110 tooltip';
  shareButton.innerHTML = '<i class="fas fa-share-alt"></i>';
  shareButton.setAttribute('data-tooltip', 'اشتراک‌گذاری');
  
  // اضافه کردن دکمه به نوار ابزار
  const leftToolbar = document.querySelector('.fixed.top-4.left-4');
  leftToolbar.appendChild(shareButton);
  
  shareButton.addEventListener('click', function() {
    showShareModal();
  });
}

function showShareModal() {
  const modalHTML = `
    <div class="fixed inset-0 bg-black/70 backdrop-blur-xl z-50 flex items-center justify-center p-4">
      <div class="premium-glass rounded-3xl p-6 max-w-md w-full border border-purple-500/30 premium-slide-in">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-white font-bold text-xl flex items-center gap-3">
            <i class="fas fa-share-alt text-purple-400"></i>
            اشتراک‌گذاری
          </h3>
          <button class="premium-glass text-white/70 hover:text-white p-2 rounded-xl transition-all transform hover:scale-110 close-share-modal">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="space-y-4">
          <div class="text-center">
            <div class="text-white/80 text-sm mb-4">
              این ابزار مفید را با دوستان خود به اشتراک بگذارید
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-3">
            <button class="premium-glass p-4 rounded-2xl hover:bg-blue-500/20 transition-all transform hover:scale-105 share-platform" data-platform="whatsapp">
              <i class="fab fa-whatsapp text-green-400 text-2xl mb-2"></i>
              <div class="text-white text-sm">واتس‌اپ</div>
            </button>
            
            <button class="premium-glass p-4 rounded-2xl hover:bg-blue-400/20 transition-all transform hover:scale-105 share-platform" data-platform="telegram">
              <i class="fab fa-telegram text-blue-400 text-2xl mb-2"></i>
              <div class="text-white text-sm">تلگرام</div>
            </button>
            
            <button class="premium-glass p-4 rounded-2xl hover:bg-gray-500/20 transition-all transform hover:scale-105 share-platform" data-platform="twitter">
              <i class="fab fa-twitter text-cyan-400 text-2xl mb-2"></i>
              <div class="text-white text-sm">توییتر</div>
            </button>
            
            <button class="premium-glass p-4 rounded-2xl hover:bg-red-500/20 transition-all transform hover:scale-105 share-platform" data-platform="link">
              <i class="fas fa-link text-red-400 text-2xl mb-2"></i>
              <div class="text-white text-sm">کپی لینک</div>
            </button>
          </div>
          
          <div class="premium-glass p-4 rounded-2xl border border-purple-500/20">
            <div class="text-white text-sm mb-2">لینک مستقیم:</div>
            <div class="flex gap-2">
              <input type="text" readonly value="${window.location.href}" class="flex-1 premium-glass text-white rounded-xl px-3 py-2 text-sm">
              <button class="premium-glass text-white p-2 rounded-xl hover:bg-white/20 transition-colors copy-link">
                <i class="fas fa-copy"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  const modalContainer = document.createElement('div');
  modalContainer.innerHTML = modalHTML;
  document.body.appendChild(modalContainer);
  
  // مدیریت اشتراک‌گذاری
  modalContainer.querySelectorAll('.share-platform').forEach(btn => {
    btn.addEventListener('click', function() {
      const platform = this.getAttribute('data-platform');
      shareOnPlatform(platform);
    });
  });
  
  // کپی لینک
  modalContainer.querySelector('.copy-link').addEventListener('click', function() {
    const linkInput = modalContainer.querySelector('input[type="text"]');
    linkInput.select();
    document.execCommand('copy');
    showNotification('لینک با موفقیت کپی شد', 'success');
  });
  
  // بستن مودال
  modalContainer.querySelector('.close-share-modal').addEventListener('click', function() {
    modalContainer.remove();
  });
  
  modalContainer.addEventListener('click', function(e) {
    if (e.target === this) {
      this.remove();
    }
  });
}

function shareOnPlatform(platform) {
  const url = encodeURIComponent(window.location.href);
  const title = encodeURIComponent('ربات ماینکرفت حرفه‌ای - دستیار هوشمند ماینکرفت');
  const text = encodeURIComponent('این ابزار فوق‌العاده رو برای پیشرفت در ماینکرفت امتحان کن! 🎮');
  
  const shareUrls = {
    whatsapp: `https://wa.me/?text=${text}%20${url}`,
    telegram: `https://t.me/share/url?url=${url}&text=${text}`,
    twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    link: url
  };
  
  if (platform === 'link') {
    navigator.clipboard.writeText(window.location.href).then(() => {
      showNotification('لینک با موفقیت کپی شد', 'success');
    });
  } else {
    window.open(shareUrls[platform], '_blank');
    showNotification(`در حال اشتراک‌گذاری در ${platform}...`, 'info');
  }
}

// ==================== سیستم آفلاین ====================
function initOfflineSupport() {
  // بررسی وضعیت اتصال
  window.addEventListener('online', function() {
    showNotification('اتصال اینترنت برقرار شد', 'success');
    document.getElementById('statusIndicator').querySelector('span').textContent = 'آنلاین - حالت حرفه‌ای';
  });
  
  window.addEventListener('offline', function() {
    showNotification('اتصال اینترنت قطع شد', 'warning');
    document.getElementById('statusIndicator').querySelector('span').textContent = 'آفلاین - حالت محدود';
  });
  
  // ذخیره‌سازی آفلاین
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').then(function(registration) {
      console.log('ServiceWorker registered with scope:', registration.scope);
    }).catch(function(error) {
      console.log('ServiceWorker registration failed:', error);
    });
  }
}

// ==================== سیستم پشتیبان‌گیری ====================
function initBackupSystem() {
  const backupButton = document.createElement('button');
  backupButton.className = 'premium-glass text-white p-3 rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:scale-110 tooltip';
  backupButton.innerHTML = '<i class="fas fa-cloud-upload-alt"></i>';
  backupButton.setAttribute('data-tooltip', 'پشتیبان‌گیری');
  
  // اضافه کردن دکمه به نوار ابزار
  const leftToolbar = document.querySelector('.fixed.top-4.left-4');
  leftToolbar.appendChild(backupButton);
  
  backupButton.addEventListener('click', function() {
    createBackup();
  });
}

function createBackup() {
  try {
    const backupData = {
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      data: {
        history: JSON.parse(localStorage.getItem('minecraft_chat_history') || '[]'),
        notes: JSON.parse(localStorage.getItem('minecraft_notes') || '[]'),
        challenges: JSON.parse(localStorage.getItem('challengeStats') || '{}'),
        settings: {
          theme: localStorage.getItem('preferred-theme'),
          language: localStorage.getItem('preferred-language'),
          fontSize: localStorage.getItem('preferred-font-size')
        }
      }
    };
    
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `minecraft-assistant-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    
    showNotification('پشتیبان با موفقیت ایجاد و دانلود شد', 'success');
    
  } catch (error) {
    showNotification('خطا در ایجاد پشتیبان', 'error');
  }
}
// ==================== سیستم بازیابی ====================
function initRestoreSystem() {
  const restoreButton = document.createElement('button');
  restoreButton.className = 'premium-glass text-white p-3 rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:scale-110 tooltip';
  restoreButton.innerHTML = '<i class="fas fa-cloud-download-alt"></i>';
  restoreButton.setAttribute('data-tooltip', 'بازیابی');
  
  // اضافه کردن دکمه به نوار ابزار
  const leftToolbar = document.querySelector('.fixed.top-4.left-4');
  leftToolbar.appendChild(restoreButton);
  
  restoreButton.addEventListener('click', function() {
    showRestoreModal();
  });
}

function showRestoreModal() {
  const modalHTML = `
    <div class="fixed inset-0 bg-black/70 backdrop-blur-xl z-50 flex items-center justify-center p-4">
      <div class="premium-glass rounded-3xl p-6 max-w-md w-full border border-blue-500/30 premium-slide-in">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-white font-bold text-xl flex items-center gap-3">
            <i class="fas fa-cloud-download-alt text-blue-400"></i>
            بازیابی اطلاعات
          </h3>
          <button class="premium-glass text-white/70 hover:text-white p-2 rounded-xl transition-all transform hover:scale-110 close-restore-modal">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="space-y-4">
          <div class="text-center">
            <div class="text-white/80 text-sm mb-4">
              فایل پشتیبان خود را برای بازیابی اطلاعات انتخاب کنید
            </div>
          </div>
          
          <div class="premium-glass p-4 rounded-2xl border border-blue-500/20 text-center">
            <i class="fas fa-file-upload text-blue-400 text-3xl mb-3"></i>
            <input type="file" id="backupFile" accept=".json" class="hidden">
            <label for="backupFile" class="premium-glass bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white py-3 px-6 rounded-xl transition-all transform hover:scale-105 font-semibold cursor-pointer inline-block">
              انتخاب فایل پشتیبان
            </label>
          </div>
          
          <div id="restorePreview" class="premium-glass p-4 rounded-2xl border border-blue-500/20 hidden">
            <!-- پیش‌نمایش اطلاعات بازیابی -->
          </div>
          
          <div class="flex gap-3">
            <button id="confirmRestore" class="flex-1 premium-glass bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-3 rounded-2xl transition-all transform hover:scale-105 font-semibold hidden">
              <i class="fas fa-check mr-2"></i>
              تأیید بازیابی
            </button>
            <button class="flex-1 premium-glass bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white py-3 rounded-2xl transition-all transform hover:scale-105 font-semibold close-restore-modal">
              انصراف
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  const modalContainer = document.createElement('div');
  modalContainer.innerHTML = modalHTML;
  document.body.appendChild(modalContainer);
  
  // مدیریت انتخاب فایل
  const fileInput = modalContainer.querySelector('#backupFile');
  fileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
      previewBackupFile(file, modalContainer);
    }
  });
  
  // تأیید بازیابی
  modalContainer.querySelector('#confirmRestore').addEventListener('click', function() {
    const file = fileInput.files[0];
    if (file) {
      restoreFromBackup(file);
      modalContainer.remove();
    }
  });
  
  // بستن مودال
  modalContainer.querySelector('.close-restore-modal').addEventListener('click', function() {
    modalContainer.remove();
  });
  
  modalContainer.addEventListener('click', function(e) {
    if (e.target === this) {
      this.remove();
    }
  });
}

function previewBackupFile(file, modalContainer) {
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const backupData = JSON.parse(e.target.result);
      const preview = modalContainer.querySelector('#restorePreview');
      const confirmBtn = modalContainer.querySelector('#confirmRestore');
      
      preview.innerHTML = `
        <div class="text-green-300 font-semibold mb-2">✓ فایل پشتیبان معتبر</div>
        <div class="text-white/70 text-sm space-y-1">
          <div>تاریخ پشتیبان: ${new Date(backupData.timestamp).toLocaleString('fa-IR')}</div>
          <div>تاریخچه: ${backupData.data.history.length} پیام</div>
          <div>یادداشت‌ها: ${backupData.data.notes.length} یادداشت</div>
          <div>چالش‌ها: ${backupData.data.challenges.completed || 0} تکمیل شده</div>
        </div>
      `;
      
      preview.classList.remove('hidden');
      confirmBtn.classList.remove('hidden');
      
    } catch (error) {
      showNotification('فایل پشتیبان نامعتبر است', 'error');
    }
  };
  reader.readAsText(file);
}

function restoreFromBackup(file) {
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const backupData = JSON.parse(e.target.result);
      
      // بازیابی داده‌ها
      if (backupData.data.history) {
        localStorage.setItem('minecraft_chat_history', JSON.stringify(backupData.data.history));
      }
      if (backupData.data.notes) {
        localStorage.setItem('minecraft_notes', JSON.stringify(backupData.data.notes));
      }
      if (backupData.data.challenges) {
        localStorage.setItem('challengeStats', JSON.stringify(backupData.data.challenges));
      }
      if (backupData.data.settings) {
        if (backupData.data.settings.theme) {
          localStorage.setItem('preferred-theme', backupData.data.settings.theme);
        }
        if (backupData.data.settings.language) {
          localStorage.setItem('preferred-language', backupData.data.settings.language);
        }
        if (backupData.data.settings.fontSize) {
          localStorage.setItem('preferred-font-size', backupData.data.settings.fontSize);
        }
      }
      
      showNotification('اطلاعات با موفقیت بازیابی شد', 'success');
      
      // ریلود صفحه برای اعمال تغییرات
      setTimeout(() => {
        window.location.reload();
      }, 2000);
      
    } catch (error) {
      showNotification('خطا در بازیابی اطلاعات', 'error');
    }
  };
  reader.readAsText(file);
}

// ==================== سیستم گزارش‌گیری ====================
function initReportingSystem() {
  const reportButton = document.createElement('button');
  reportButton.className = 'premium-glass text-white p-3 rounded-2xl hover:bg-white/20 transition-all duration-300 transform hover:scale-110 tooltip';
  reportButton.innerHTML = '<i class="fas fa-flag"></i>';
  reportButton.setAttribute('data-tooltip', 'گزارش مشکل');
  
  // اضافه کردن دکمه به نوار ابزار
  const rightToolbar = document.querySelector('.fixed.top-4.right-4');
  rightToolbar.appendChild(reportButton);
  
  reportButton.addEventListener('click', function() {
    showReportModal();
  });
}

function showReportModal() {
  const modalHTML = `
    <div class="fixed inset-0 bg-black/70 backdrop-blur-xl z-50 flex items-center justify-center p-4">
      <div class="premium-glass rounded-3xl p-6 max-w-md w-full border border-orange-500/30 premium-slide-in">
        <div class="flex justify-between items-center mb-6">
          <h3 class="text-white font-bold text-xl flex items-center gap-3">
            <i class="fas fa-flag text-orange-400"></i>
            گزارش مشکل
          </h3>
          <button class="premium-glass text-white/70 hover:text-white p-2 rounded-xl transition-all transform hover:scale-110 close-report-modal">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="space-y-4">
          <div>
            <label class="text-white text-sm font-semibold block mb-2">نوع مشکل:</label>
            <select class="w-full premium-glass border-2 border-orange-500/30 text-white rounded-2xl px-4 py-3 focus:outline-none focus:border-orange-400">
              <option value="bug">🐞 باگ فنی</option>
              <option value="performance">⚡ مشکل عملکرد</option>
              <option value="ui">🎨 مشکل رابط کاربری</option>
              <option value="content">📝 مشکل محتوا</option>
              <option value="other">🔧 سایر</option>
            </select>
          </div>
          
          <div>
            <label class="text-white text-sm font-semibold block mb-2">شرح مشکل:</label>
            <textarea class="w-full h-32 premium-glass border-2 border-orange-500/30 text-white rounded-2xl px-4 py-3 focus:outline-none focus:border-orange-400 placeholder-white/50 resize-none" placeholder="مشکل را با جزئیات کامل شرح دهید..."></textarea>
          </div>
          
          <div>
            <label class="text-white text-sm font-semibold block mb-2">مراحل تولید مشکل:</label>
            <textarea class="w-full h-24 premium-glass border-2 border-orange-500/30 text-white rounded-2xl px-4 py-3 focus:outline-none focus:border-orange-400 placeholder-white/50 resize-none" placeholder="۱. ...&#10;۲. ...&#10;۳. ..."></textarea>
          </div>
          
          <div class="flex gap-3">
            <button class="flex-1 premium-glass bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white py-3 rounded-2xl transition-all transform hover:scale-105 font-semibold">
              <i class="fas fa-paper-plane mr-2"></i>
              ارسال گزارش
            </button>
            <button class="flex-1 premium-glass bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white py-3 rounded-2xl transition-all transform hover:scale-105 font-semibold close-report-modal">
              انصراف
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  
  const modalContainer = document.createElement('div');
  modalContainer.innerHTML = modalHTML;
  document.body.appendChild(modalContainer);
  
  // بستن مودال
  modalContainer.querySelector('.close-report-modal').addEventListener('click', function() {
    modalContainer.remove();
  });
  
  modalContainer.addEventListener('click', function(e) {
    if (e.target === this) {
      this.remove();
    }
  });
}
// ==================== راه‌اندازی نهایی تمام سیستم‌ها ====================
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 راه‌اندازی سیستم‌های پیشرفته...');
  
  // راه‌اندازی سیستم‌های اصلی
  initAdvancedPanelSystem();
  initAdvancedModals();
  initQuickReplies();
  initFontSizeControls();
  initTypingIndicator();
  initPerformanceOptimization();
  
  // راه‌اندازی سیستم‌های اختیاری
  setTimeout(() => {
    try {
      initVoiceAssistant();
      initSharingSystem();
      initOfflineSupport();
      initBackupSystem();
      initRestoreSystem();
      initReportingSystem();
      
      console.log('✅ تمام سیستم‌های پیشرفته با موفقیت راه‌اندازی شدند!');
      
    } catch (error) {
      console.warn('⚠️ برخی سیستم‌های اختیاری راه‌اندازی نشدند:', error);
    }
  }, 500);
  
  // نمایش وضعیت نهایی
  setTimeout(() => {
    showNotification('🎮 ربات ماینکرفت حرفه‌ای آماده خدمت‌رسانی است!', 'success');
    
    // نمایش tip مفید
    setTimeout(() => {
      showNotification('💡 نکته: از کلیدهای Ctrl+H برای تاریخچه و Ctrl+T برای ابزارها استفاده کنید', 'info');
    }, 3000);
  }, 1000);
  
  // سیستم سلامت برنامه
  setInterval(() => {
    checkAppHealth();
  }, 60000); // هر 1 دقیقه
});

// ==================== سیستم سلامت برنامه ====================
function checkAppHealth() {
  const healthChecks = {
    localStorage: checkLocalStorage(),
    memory: checkMemoryUsage(),
    performance: checkPerformance(),
    connectivity: navigator.onLine
  };
  
  const issues = Object.entries(healthChecks).filter(([_, status]) => !status).map(([key]) => key);
  
  if (issues.length > 0) {
    console.warn('مسائل سلامت برنامه:', issues);
    
    if (issues.includes('localStorage')) {
      showNotification('⚠️ فضای ذخیره‌سازی کم است', 'warning');
    }
    
    if (issues.includes('performance')) {
      showNotification('⚡ عملکرد برنامه کند است', 'warning');
    }
  }
}

function checkLocalStorage() {
  try {
    localStorage.setItem('health_check', 'test');
    localStorage.removeItem('health_check');
    return true;
  } catch (e) {
    return false;
  }
}

function checkMemoryUsage() {
  // شبیه‌سازی بررسی حافظه
  return performance.memory ? (performance.memory.usedJSHeapSize / performance.memory.totalJSHeapSize) < 0.8 : true;
}

function checkPerformance() {
  return performance.now() > 0; // بررسی ساده عملکرد
}

// ==================== توابع کمکی جهانی ====================
// تابع برای کپی به کلیپبورد
window.copyToClipboard = function(text) {
  navigator.clipboard.writeText(text).then(() => {
    showNotification('متن با موفقیت کپی شد', 'success');
  }).catch(() => {
    // fallback برای مرورگرهای قدیمی
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    showNotification('متن با موفقیت کپی شد', 'success');
  });
};

// تابع برای نمایش نوتیفیکیشن
window.showNotification = showNotification;

// تابع برای مدیریت خطاهای全局
window.addEventListener('error', function(e) {
  console.error('خطای全局:', e.error);
  showNotification('خطای غیرمنتظره رخ داد', 'error');
});

window.addEventListener('unhandledrejection', function(e) {
  console.error('Promise رد شده:', e.reason);
  showNotification('خطای سیستمی رخ داد', 'error');
});

// ==================== انیمیشن‌های پیشرفته CSS ====================
const advancedStyles = `
  @keyframes bounce {
    0%, 20%, 53%, 80%, 100% {
      transform: translate3d(0,0,0);
    }
    40%, 43% {
      transform: translate3d(0,-15px,0);
    }
    70% {
      transform: translate3d(0,-7px,0);
    }
    90% {
      transform: translate3d(0,-3px,0);
    }
  }
  
  @keyframes pulse {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
    100% {
      transform: scale(1);
    }
  }
  
  @keyframes shake {
    0%, 100% {
      transform: translateX(0);
    }
    10%, 30%, 50%, 70%, 90% {
      transform: translateX(-5px);
    }
    20%, 40%, 60%, 80% {
      transform: translateX(5px);
    }
  }
  
  .animate-bounce {
    animation: bounce 1s ease-in-out infinite;
  }
  
  .animate-pulse {
    animation: pulse 2s ease-in-out infinite;
  }
  
  .animate-shake {
    animation: shake 0.5s ease-in-out;
  }
  
  .line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  .line-clamp-3 {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  /* بهبود responsive design */
  @media (max-width: 768px) {
    .premium-glass {
      backdrop-filter: blur(10px);
    }
    
    .fixed.top-4.left-4,
    .fixed.top-4.right-4 {
      flex-wrap: wrap;
      gap: 4px;
    }
    
    .fixed.top-4.left-4 button,
    .fixed.top-4.right-4 button {
      padding: 8px;
    }
    
    #chatbox {
      height: 50vh;
    }
  }
  
  @media (max-width: 480px) {
    .w-full.max-w-4xl {
      margin: 8px;
      border-radius: 20px;
    }
    
    .p-6 {
      padding: 16px;
    }
    
    .text-4xl {
      font-size: 28px;
    }
    
    .text-2xl {
      font-size: 20px;
    }
  }
`;

// اضافه کردن استایل‌های پیشرفته به صفحه
const styleElement = document.createElement('style');
styleElement.textContent = advancedStyles;
document.head.appendChild(styleElement);

console.log('🎉 ربات ماینکرفت حرفه‌ای با تمام قابلیت‌ها راه‌اندازی شد!');
// ==================== سیستم تم و مخفی کردن در موبایل ====================
function initThemeSystem() {
  const themeColors = document.querySelectorAll('.theme-color');
  
  // بارگذاری تم ذخیره شده
  const savedTheme = localStorage.getItem('preferred-theme') || 'green';
  applyTheme(savedTheme);
  
  themeColors.forEach(btn => {
    btn.addEventListener('click', function() {
      const theme = this.getAttribute('data-theme');
      applyTheme(theme);
    });
  });
}

function applyTheme(theme) {
  // حذف تمام تم‌ها
  document.body.className = document.body.className.replace(/theme-\w+/g, '');
  // اضافه کردن تم جدید
  document.body.classList.add(`theme-${theme}`);
  
  // آپدیت border برای دکمه‌های انتخاب تم
  const themeColors = document.querySelectorAll('.theme-color');
  themeColors.forEach(btn => {
    if (btn.getAttribute('data-theme') === theme) {
      btn.classList.replace('border-transparent', 'border-white');
      btn.classList.add('premium-glow');
    } else {
      btn.classList.replace('border-white', 'border-transparent');
      btn.classList.remove('premium-glow');
    }
  });
  
  showNotification(`تم ${getThemeName(theme)} فعال شد`, 'success');
  localStorage.setItem('preferred-theme', theme);
}

function getThemeName(theme) {
  const names = {
    green: 'سبز',
    blue: 'آبی', 
    orange: 'نارنجی',
    purple: 'بنفش'
  };
  return names[theme] || theme;
}

// راه‌اندازی سیستم تم
initThemeSystem();
// ==================== سیستم مدیریت پنل‌ها و پیام‌ها ====================
// غیر فعال کردن پنل آمار به طور پیش‌فرض
document.getElementById('statsPanel').classList.add('hidden');

// اضافه کردن دکمه بستن به همه پنل‌ها
function addCloseButtonsToPanels() {
  const panels = ['historyPanel', 'toolsPanel', 'statsPanel', 'languagePanel'];
  
  panels.forEach(panelId => {
    const panel = document.getElementById(panelId);
    if (panel && !panel.querySelector('.panel-close-btn')) {
      const closeBtn = document.createElement('button');
      closeBtn.className = 'panel-close-btn premium-glass text-white/70 hover:text-white p-2 rounded-xl transition-all transform hover:scale-110 absolute top-4 left-4';
      closeBtn.innerHTML = '<i class="fas fa-times"></i>';
      closeBtn.onclick = () => panel.classList.add('hidden');
      
      panel.style.position = 'relative';
      panel.appendChild(closeBtn);
    }
  });
}

// راه‌اندازی سیستم
addCloseButtonsToPanels();



/* ==== INLINE SCRIPT BLOCK #2 (verbatim) ==== */

  // مقداردهی EmailJS
  (function() {
    emailjs.init("4G1UiOlki3v7HbaNl"); // ← اینجا Public Key خودت رو بگذار
  })();

  // باز و بسته کردن مودال
  document.getElementById("openFeedback").addEventListener("click", () => {
    document.getElementById("feedbackModal").classList.remove("hidden");
  });
  document.getElementById("closeFeedback").addEventListener("click", () => {
    document.getElementById("feedbackModal").classList.add("hidden");
  });

  // ارسال فرم بازخورد
  document.getElementById("feedbackForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const params = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      message: document.getElementById("message").value
    };

    emailjs.send("service_mb51nmn", "template_yjx0c58", params)
      .then(function() {
        alert("✅ بازخورد شما با موفقیت ارسال شد!");
        document.getElementById("feedbackForm").reset();
        document.getElementById("feedbackModal").classList.add("hidden");
      }, function(error) {
        alert("❌ خطایی رخ داد:\n" + JSON.stringify(error));
      });
  });
  // ==================== سیستم مدیریت پنل‌ها برای موبایل ====================
function initMobilePanelSystem() {
    const panels = {
        'historyToggle': 'historyPanel',
        'toolsToggle': 'toolsPanel', 
        'statsToggle': 'statsPanel',
        'languageToggle': 'languagePanel',
        'premiumToggle': 'premiumModal'
    };

    // مخفی کردن اولیه همه پنل‌ها
    Object.values(panels).forEach(panelId => {
        const panel = document.getElementById(panelId);
        if (panel) panel.classList.add('hidden');
    });

    // استفاده از دکمه‌های نوار موبایل
    Object.entries(panels).forEach(([toggleId, panelId]) => {
        const toggle = document.getElementById(toggleId);
        const panel = document.getElementById(panelId);
        
        if (toggle && panel) {
            // حذف event listenerهای قبلی
            const newToggle = toggle.cloneNode(true);
            toggle.parentNode.replaceChild(newToggle, toggle);
            
            newToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                const isHidden = panel.classList.contains('hidden');
                
                // ابتدا همه پنل‌ها را مخفی کن
                hideAllMobilePanels();
                
                // سپس پنل جاری را نمایش بده
                if (isHidden) {
                    panel.classList.remove('hidden');
                    
                    // بارگذاری محتوای خاص هر پنل
                    switch(panelId) {
                        case 'historyPanel':
                            loadHistory();
                            break;
                        case 'statsPanel':
                            loadAdvancedStats();
                            break;
                    }
                }
            });
            
            // جلوگیری از بستن پنل وقتی روی خود پنل کلیک می‌شود
            panel.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        }
    });

    // بستن پنل‌ها با کلیک بیرون
    document.addEventListener('click', hideAllMobilePanels);
    
    // بستن با کلید ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hideAllMobilePanels();
        }
    });
}

function hideAllMobilePanels() {
    const panels = ['historyPanel', 'toolsPanel', 'statsPanel', 'languagePanel'];
    panels.forEach(panelId => {
        const panel = document.getElementById(panelId);
        if (panel) panel.classList.add('hidden');
    });
}

// راه‌اندازی سیستم موبایل بعد از لود صفحه
setTimeout(() => {
    initMobilePanelSystem();
    console.log('✅ سیستم پنل‌های موبایل راه‌اندازی شد');
}, 1000);
// ==================== سیستم پنل‌های مودال برای موبایل ====================
function initModalPanelSystem() {
    const panels = {
        'historyToggle': 'historyPanel',
        'toolsToggle': 'toolsPanel', 
        'statsToggle': 'statsPanel',
        'languageToggle': 'languagePanel'
    };

    // مخفی کردن اولیه همه پنل‌ها
    Object.values(panels).forEach(panelId => {
        const panel = document.getElementById(panelId);
        if (panel) {
            panel.classList.add('hidden');
            // اضافه کردن دکمه بستن
            if (!panel.querySelector('.modal-close-btn')) {
                const closeBtn = document.createElement('button');
                closeBtn.className = 'modal-close-btn premium-glass text-white p-2 rounded-xl absolute top-4 left-4 z-10 hover:bg-red-500/20';
                closeBtn.innerHTML = '<i class="fas fa-times"></i>';
                closeBtn.onclick = () => panel.classList.add('hidden');
                panel.style.position = 'relative';
                panel.appendChild(closeBtn);
            }
        }
    });

    // event listener برای دکمه‌های موبایل
    Object.entries(panels).forEach(([toggleId, panelId]) => {
        const toggle = document.getElementById(toggleId);
        const panel = document.getElementById(panelId);
        
        if (toggle && panel) {
            toggle.addEventListener('click', (e) => {
                e.stopPropagation();
                hideAllModalPanels();
                panel.classList.remove('hidden');
                
                // بارگذاری محتوا
                switch(panelId) {
                    case 'historyPanel':
                        loadHistory();
                        break;
                    case 'statsPanel':
                        loadAdvancedStats();
                        break;
                }
            });
        }
    });

    // بستن با کلیک بیرون یا ESC
    document.addEventListener('click', hideAllModalPanels);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') hideAllModalPanels();
    });
}

function hideAllModalPanels() {
    const panels = ['historyPanel', 'toolsPanel', 'statsPanel', 'languagePanel'];
    panels.forEach(panelId => {
        const panel = document.getElementById(panelId);
        if (panel) panel.classList.add('hidden');
    });
}

// راه‌اندازی
setTimeout(initModalPanelSystem, 1000);
// ==================== رفع مشکل منوی موبایل بعد از بستن پنل‌ها ====================
function fixMobileMenuIssue() {
    // وقتی پنل‌ها بسته می‌شوند، مطمئن شو منوی موبایل قابل دیدن است
    const mobileToolbar = document.querySelector('.mobile-toolbar');
    
    // نظارت بر تغییرات پنل‌ها
    const panels = ['historyPanel', 'toolsPanel', 'statsPanel', 'languagePanel'];
    
    panels.forEach(panelId => {
        const panel = document.getElementById(panelId);
        if (panel) {
            // وقتی پنل بسته می‌شه، منوی موبایل رو فعال کن
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.attributeName === 'class') {
                        if (panel.classList.contains('hidden')) {
                            // پنل بسته شده - منوی موبایل رو نمایش بده
                            if (mobileToolbar) {
                                mobileToolbar.style.display = 'flex';
                                mobileToolbar.style.visibility = 'visible';
                                mobileToolbar.style.opacity = '1';
                            }
                        }
                    }
                });
            });
            
            observer.observe(panel, {
                attributes: true,
                attributeFilter: ['class']
            });
        }
    });
    
    // همچنین وقتی روی ابزارها کلیک می‌شه
    document.querySelectorAll('.tool-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // پنل tools رو مخفی کن
            document.getElementById('toolsPanel').classList.add('hidden');
            
            // منوی موبایل رو نمایش بده
            if (mobileToolbar) {
                mobileToolbar.style.display = 'flex';
                mobileToolbar.style.visibility = 'visible';
                mobileToolbar.style.opacity = '1';
            }
        });
    });
    
    // برای مودال‌های ابزارها
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            // بعد از بستن مودال، منوی موبایل رو نمایش بده
            setTimeout(() => {
                if (mobileToolbar) {
                    mobileToolbar.style.display = 'flex';
                    mobileToolbar.style.visibility = 'visible';
                    mobileToolbar.style.opacity = '1';
                }
            }, 100);
        });
    });
}

// همچنین این تابع رو به تابع hideAllModalPanels اضافه کن
const originalHideAllModalPanels = hideAllModalPanels;
hideAllModalPanels = function() {
    originalHideAllModalPanels();
    
    // منوی موبایل رو نمایش بده
    const mobileToolbar = document.querySelector('.mobile-toolbar');
    if (mobileToolbar) {
        mobileToolbar.style.display = 'flex';
        mobileToolbar.style.visibility = 'visible';
        mobileToolbar.style.opacity = '1';
    }
};

// راه‌اندازی
setTimeout(fixMobileMenuIssue, 1500);
// فعال کردن دکمه‌های اصلی در دسکتاپ
function activateDesktopButtons() {
    const isDesktop = window.innerWidth > 768;
    
    if (isDesktop) {
        // حذف کامل منوی موبایل
        const mobileToolbar = document.querySelector('.mobile-toolbar');
        if (mobileToolbar) {
            mobileToolbar.style.display = 'none';
            mobileToolbar.remove();
        }
        
        // فعال کردن event listenerهای دکمه‌های اصلی
        const panels = {
            'historyToggle': 'historyPanel',
            'toolsToggle': 'toolsPanel', 
            'statsToggle': 'statsPanel',
            'languageToggle': 'languagePanel'
        };

        Object.entries(panels).forEach(([toggleId, panelId]) => {
            const toggle = document.getElementById(toggleId);
            const panel = document.getElementById(panelId);
            
            if (toggle && panel) {
                toggle.onclick = function(e) {
                    e.stopPropagation();
                    document.querySelectorAll([...Object.values(panels)].map(id => '#' + id).join(',')).forEach(p => {
                        if (p.id !== panelId) p.classList.add('hidden');
                    });
                    panel.classList.toggle('hidden');
                };
            }
        });
    }
}

// اجرا
setTimeout(activateDesktopButtons, 1000);
window.addEventListener('resize', activateDesktopButtons);


/* ==== INLINE SCRIPT BLOCK #3 (verbatim) ==== */

// ⚡ بهینه‌ساز عملکرد نسخه سبک
document.addEventListener("DOMContentLoaded", () => {
  // حذف افکت‌های پرمصرف در دستگاه‌های ضعیف یا هنگام افت فریم
  const reduceEffects = () => {
    const heavyElements = document.querySelectorAll('.premium-glow, .premium-float, .premium-slide-in');
    heavyElements.forEach(el => el.style.animation = 'none');

    // کاهش فیلترهای گرافیکی
    const blurred = document.querySelectorAll('[style*="backdrop-filter"], .premium-glass');
    blurred.forEach(el => {
      el.style.backdropFilter = 'none';
      el.style.background = 'rgba(0,0,0,0.3)';
    });

    console.log("✅ حالت بهینه فعال شد - انیمیشن‌ها و فیلترهای سنگین غیرفعال شدند");
  };

  // اگر FPS پایین بود، افکت‌ها را کاهش بده
  let lastTime = performance.now(), frameCount = 0;
  const checkFPS = (now) => {
    frameCount++;
    if (now - lastTime >= 1000) {
      if (frameCount < 30) reduceEffects(); // کمتر از ۳۰ فریم در ثانیه
      frameCount = 0;
      lastTime = now;
    }
    requestAnimationFrame(checkFPS);
  };
  requestAnimationFrame(checkFPS);

  // همچنین هنگام minimize یا سوئیچ تب، انیمیشن‌ها متوقف شوند
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) reduceEffects();
  });
});


/* ==== INLINE SCRIPT BLOCK #4 (verbatim) ==== */

// ===== 🧩 بهبود امنیت و تجربه کاربر =====

// 🔹 جلوگیری از تزریق HTML در پیام‌ها
function sanitizeInput(text) {
  const div = document.createElement('div');
  div.innerText = text;
  return div.innerHTML;
}

// اگر از تابع ارسال پیام استفاده می‌کنی، ورودی را ایمن کن:
if (typeof sendMessage === "function") {
  const originalSend = sendMessage;
  sendMessage = function() {
    const input = document.getElementById("userInput");
    if (!input) return;
    const cleanText = sanitizeInput(input.value.trim());
    input.value = cleanText;
    if (cleanText === "") return; // جلوگیری از ارسال پیام خالی
    originalSend();
  };
}

// 🔹 جلوگیری از اسپم (تاخیر ۲ ثانیه بین پیام‌ها)
let canSend = true;
if (typeof sendMessage === "function") {
  const oldSend = sendMessage;
  sendMessage = function() {
    if (!canSend) {
      alert("⏱ لطفاً چند لحظه صبر کنید...");
      return;
    }
    canSend = false;
    setTimeout(() => canSend = true, 2000);
    oldSend();
  };
}

// 🔹 تایپینگ افکت برای پاسخ‌های هوش مصنوعی
function typeWriterEffect(element, text, speed = 20) {
  element.innerHTML = "";
  let i = 0;
  const timer = setInterval(() => {
    element.innerHTML += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(timer);
  }, speed);
}

// مثال استفاده: بعد از دریافت پاسخ از AI:
function showBotMessage(text) {
  const chatBox = document.getElementById("chatBox");
  const msg = document.createElement("div");
  msg.className = "chat-message bot";
  chatBox.appendChild(msg);
  typeWriterEffect(msg, text);
}

// 🔹 تشخیص قطع اینترنت
window.addEventListener("offline", () => {
  const warn = document.createElement("div");
  warn.innerText = "🚫 اتصال اینترنت قطع شده است.";
  warn.style.cssText = `
    position:fixed; top:10px; left:50%; transform:translateX(-50%);
    background:#f43f5e; color:white; padding:8px 16px; border-radius:12px;
    z-index:99999; font-weight:bold; font-family:inherit;
  `;
  document.body.appendChild(warn);
});


// ==== RUNTIME PATCH (added; original code unchanged) ====
// Ensures safer stacking context and mitigates duplicate IDs at runtime without editing original DOM markup
(function(){
  try {
    // z-index sane defaults for common layers if custom CSS was conflicting
    const root = document.documentElement;
    if (!getComputedStyle(root).getPropertyValue('--z-modal')) {
      root.style.setProperty('--z-base','10');
      root.style.setProperty('--z-overlay','1000');
      root.style.setProperty('--z-modal','1100');
      root.style.setProperty('--z-toast','1200');
    }
    // Deduplicate IDs (keep first; suffix next ones). This helps querySelector work deterministically.
    const seen = new Map();
    document.querySelectorAll('[id]').forEach(el => {
      const id = el.id;
      if (!seen.has(id)) { seen.set(id, 1); return; }
      const n = seen.get(id) + 1; seen.set(id, n);
      const newId = id + '-' + n;
      el.setAttribute('id', newId);
      // Try to update aria-controls / for references in the same subtree
      el.closest('body')?.querySelectorAll('[aria-controls="'+id+'"]').forEach(r => r.setAttribute('aria-controls', newId));
      el.closest('body')?.querySelectorAll('label[for="'+id+'"]').forEach(r => r.setAttribute('for', newId));
      el.dataset.dupOf = id;
    });
  } catch(e) { console.warn('runtime-patch error', e); }
})();
