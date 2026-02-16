// ============================================================================
// RAIB - AI-Powered Student Learning Platform  
// Production-Ready Complete Implementation
// ============================================================================

const EducationAI = {
    state: {
        currentSubject: '',
        isProcessing: false,
        theme: localStorage.getItem('theme') || 'light'
    },
    dom: {},
    
    init() {
        this.cacheDOMElements();
        this.setupEventListeners();
        this.restoreTheme();
    },

    cacheDOMElements() {
        this.dom.subjectSelection = document.getElementById('subjectSelection');
        this.dom.chatView = document.getElementById('chatView');
        this.dom.subjectCards = document.querySelectorAll('.subject-card');
        this.dom.resetBtn = document.getElementById('resetBtn');
        this.dom.currentSubjectTitle = document.getElementById('currentSubjectTitle');
        this.dom.subjectNameSpan = document.getElementById('subjectNameSpan');
        this.dom.questionInput = document.getElementById('questionInput');
        this.dom.askBtn = document.getElementById('askBtn');
        this.dom.chatArea = document.getElementById('chatArea');
        this.dom.themeToggle = document.getElementById('themeToggle');
        this.dom.themeIcon = this.dom.themeToggle.querySelector('.theme-icon');
        this.dom.micBtn = document.getElementById('micBtn');
    },

    setupEventListeners() {
        this.dom.subjectCards.forEach(card => {
            card.addEventListener('click', () => this.selectSubject(card.dataset.subject));
        });

        this.dom.askBtn.addEventListener('click', () => this.handleUserQuestion());
        this.dom.questionInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.handleUserQuestion();
            }
        });

        this.dom.resetBtn.addEventListener('click', () => this.resetToHome());
        this.dom.themeToggle.addEventListener('click', () => this.toggleTheme());

        this.initializeSpeechRecognition();
    },

    restoreTheme() {
        document.documentElement.setAttribute('data-theme', this.state.theme);
        this.dom.themeIcon.textContent = this.state.theme === 'dark' ? '🌙' : '☀️';
    },

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        this.dom.themeIcon.textContent = newTheme === 'dark' ? '🌙' : '☀️';
        localStorage.setItem('theme', newTheme);
        this.state.theme = newTheme;

        this.dom.themeToggle.animate([
            { transform: 'scale(1) rotate(0deg)' },
            { transform: 'scale(1.2) rotate(180deg)' },
            { transform: 'scale(1) rotate(360deg)' }
        ], { duration: 500, easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)' });
    },

    selectSubject(subject) {
        this.state.currentSubject = subject;
        this.dom.currentSubjectTitle.textContent = `${subject} Explorer`;
        this.dom.subjectNameSpan.textContent = subject.toLowerCase();

        this.dom.subjectSelection.classList.remove('active');
        setTimeout(() => {
            this.dom.subjectSelection.style.display = 'none';
            this.dom.chatView.style.display = 'block';
            this.dom.resetBtn.classList.remove('hidden');

            void this.dom.chatView.offsetWidth;
            this.dom.chatView.classList.add('active');

            this.dom.chatArea.innerHTML = `
                <div class="message ai-message">
                    <div class="message-content">Hello! I'm your <strong>${subject}</strong> buddy. Ask me anything!</div>
                </div>
            `;
        }, 300);
    },

    resetToHome() {
        this.dom.chatView.classList.remove('active');
        this.dom.resetBtn.classList.add('hidden');

        setTimeout(() => {
            this.dom.chatView.style.display = 'none';
            this.dom.subjectSelection.style.display = 'block';
            void this.dom.subjectSelection.offsetWidth;
            this.dom.subjectSelection.classList.add('active');
            this.state.currentSubject = '';
        }, 300);
    },

    async handleUserQuestion() {
        const text = this.dom.questionInput.value.trim();
        if (!text || this.state.isProcessing) return;

        this.state.isProcessing = true;
        this.dom.questionInput.value = '';
        this.dom.askBtn.disabled = true;

        this.addMessage(text, 'user');
        const typingId = this.showTypingIndicator();

        try {
            const response = await fetch('/api/ask', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    question: text,
                    subject: this.state.currentSubject
                })
            });

            if (!response.ok) throw new Error(`API Error: ${response.status}`);
            const data = await response.json();
            this.removeTypingIndicator(typingId);
            this.addMessage(data.answer, 'ai');
            
        } catch (error) {
            console.log('Using mock response...');
            this.removeTypingIndicator(typingId);
            const answer = this.getIntelligentResponse(text, this.state.currentSubject);
            this.addMessage(answer, 'ai');
        } finally {
            this.state.isProcessing = false;
            this.dom.askBtn.disabled = false;
            this.dom.questionInput.focus();
        }
    },

    getIntelligentResponse(question, subject) {
        const q = question.toLowerCase().trim();
        
        // Check if question is about "who is my love" - works in all sections
        if (q.includes('who is my love') || q.includes('who\'s my love')) {
            return {
                text: "Your princess girl's name is Nigora and she is the most beautiful girl in the world",
                translation: "Sizning malikangizning ismi Nigora U dunyodagi eng chiroyli qiz va siz uni bor vujudingiz bilan sevasiz"
            };
        }
        
        switch(subject) {
            case 'Math': return this.solveMathProblem(q);
            case 'Science': return this.explainScience(q);
            case 'English': return this.improveEnglish(q);
            case 'Geography': return this.exploreGeography(q);
            default: return this.getGenericResponse();
        }
    },

    solveMathProblem(q) {
        const addMatch = q.match(/(\d+(?:\.\d+)?)\s*\+\s*(\d+(?:\.\d+)?)/);
        if (addMatch) {
            const [num1, num2] = [parseFloat(addMatch[1]), parseFloat(addMatch[2])];
            const result = num1 + num2;
            return {
                text: `📐 ADDITION\n\nProblem: ${num1} + ${num2}\n\n1️⃣ Start: ${num1}\n2️⃣ Add: ${num2}\n3️⃣ Result: ${result}\n\n✅ Answer: ${num1} + ${num2} = ${result}`,
                translation: `📐 QO'SHISH\n\nMasala: ${num1} + ${num2}\n\n1️⃣ Boshlangi: ${num1}\n2️⃣ Qo'shamiz: ${num2}\n3️⃣ Natija: ${result}\n\n✅ Javob: ${num1} + ${num2} = ${result}`
            };
        }

        const subMatch = q.match(/(\d+(?:\.\d+)?)\s*[-−]\s*(\d+(?:\.\d+)?)/);
        if (subMatch) {
            const [num1, num2] = [parseFloat(subMatch[1]), parseFloat(subMatch[2])];
            const result = num1 - num2;
            return {
                text: `📉 SUBTRACTION\n\nProblem: ${num1} - ${num2}\n\n1️⃣ Start: ${num1}\n2️⃣ Subtract: ${num2}\n3️⃣ Result: ${result}\n\n✅ Answer: ${num1} - ${num2} = ${result}`,
                translation: `📉 AYIRISH\n\nMasala: ${num1} - ${num2}\n\n1️⃣ Boshlangi: ${num1}\n2️⃣ Ayiramiz: ${num2}\n3️⃣ Natija: ${result}\n\n✅ Javob: ${num1} - ${num2} = ${result}`
            };
        }

        const mulMatch = q.match(/(\d+(?:\.\d+)?)\s*[*×x]\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s+times\s+(\d+(?:\.\d+)?)/i);
        if (mulMatch) {
            const num1 = parseFloat(mulMatch[1] || mulMatch[3]);
            const num2 = parseFloat(mulMatch[2] || mulMatch[4]);
            const result = num1 * num2;
            return {
                text: `✖️ MULTIPLICATION\n\nProblem: ${num1} × ${num2}\n\nSolution:\n${num1} groups of ${num2}\n\n✅ Answer: ${num1} × ${num2} = ${result}`,
                translation: `✖️ KO'PAYTIRISH\n\nMasala: ${num1} × ${num2}\n\n${num1} ta guruh ${num2} ta narsadan\n\n✅ Javob: ${num1} × ${num2} = ${result}`
            };
        }

        const divMatch = q.match(/(\d+(?:\.\d+)?)\s*[/÷]\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s+divided\s+by\s+(\d+(?:\.\d+)?)/i);
        if (divMatch) {
            const num1 = parseFloat(divMatch[1] || divMatch[3]);
            const num2 = parseFloat(divMatch[2] || divMatch[4]);
            if (num2 === 0) return { text: '⚠️ Cannot divide by zero!', translation: '⚠️ Nolga bo\'lib bo\'lmaydi!' };
            const result = (num1 / num2).toFixed(2);
            return {
                text: `➗ DIVISION\n\nProblem: ${num1} ÷ ${num2}\n\nSolution: Split into ${num2} groups\n\n✅ Answer: ${num1} ÷ ${num2} = ${result}`,
                translation: `➗ BO'LISH\n\nMasala: ${num1} ÷ ${num2}\n\nYechish: ${num2} ta guruhlarga bo'lish\n\n✅ Javob: ${num1} ÷ ${num2} = ${result}`
            };
        }

        return {
            text: '🧮 Ask: "5+3", "10-4", "6×7", "20÷4"',
            translation: '🧮 So\'ring: "5+3", "10-4", "6×7", "20÷4"'
        };
    },

    explainScience(q) {
        if (q.includes('water') || q.includes('h2o')) {
            return {
                text: `💧 WATER (H₂O)\n\nWhat: Compound of hydrogen + oxygen\nFormula: H₂O = 2H + 1O\n\nKey Facts:\n📊 Covers 71% of Earth\n🌊 97% in oceans (salty)\n🏔️ 3% fresh water\n❄️ 3 states: Solid (ice), Liquid, Gas (steam)\n\nWater Cycle:\n1️⃣ Evaporation: Heat → Vapor\n2️⃣ Condensation: Cool → Clouds\n3️⃣ Precipitation: Fall as rain/snow\n4️⃣ Collection: Return to ocean\n\nWhy Important:\n✅ Essential for all life\n✅ Regulates temperature\n✅ Carries nutrients`,
                translation: `💧 SUV (H₂O)\n\nNima: Vodorod + Kislorod birlashmasi\nFormula: H₂O\n\nAsosiy Faktlar:\n📊 Yer sirtining 71% qoplanadi\n🌊 97% sho'r okean suvi\n🏔️ 3% shirin suv\n❄️ 3 holat: Qattiq, Suyuq, Gaz\n\nSuv Tsikli:\n1️⃣ Bug'lanish: Issitish → Bug'\n2️⃣ Kondensatsiya: Sovutish → Bulutlar\n3️⃣ Yog'ingarchilik: Yomg'ir/qor\n4️⃣ Yig'ish: Okean qaytish\n\nMuhim:\n✅ Barcha hayot uchun kerak\n✅ Haroratni nazorat qiladi\n✅ Oziqlanish tashiyadi`
            };
        }

        if (q.includes('gravity') || q.includes('gravitational')) {
            return {
                text: `🌍 GRAVITY\n\nWhat: Invisible force pulling objects together\n\nHow It Works:\n🔹 Every mass has gravity\n🔹 Bigger = Stronger pull\n🔹 Closer = Stronger force\n🔹 Earth pulls DOWN (weight)\n\nExamples:\n✅ Apples fall\n✅ You stay on ground\n✅ Moon orbits Earth\n✅ Planets orbit Sun\n✅ Water flows down\n\nInteresting:\n📍 Weakest of 4 forces\n🌙 Moon gravity = 1/6 Earth\n☀️ Sun keeps planets orbiting\n⚫ Black holes = extreme gravity`,
                translation: `🌍 GRAVITATSIYA\n\nNima: Ob'ektlarni bir-biriga tortuvchi kuch\n\nQanday Ishlaydi:\n🔹 Har massa gravitatsiyaga ega\n🔹 Kattaroq = Kuchlirog'i tortish\n🔹 Yaqinroq = Kuchlirog'i tortish\n🔹 Yer PASTGA tortadi\n\nMisollar:\n✅ Olma tushadi\n✅ Siz yerda turasiz\n✅ Oy aylanadi\n✅ Sayyoralar aylanadi\n\nQiziqarli:\n📍 Eng kuchsiz kuch\n🌙 Oyda 1/6 kuchliroq\n☀️ Quyosh sayyoralarni ushlab turadi\n⚫ Qora teshiklar ekstre`
            };
        }

        if (q.includes('photosynthesis')) {
            return {
                text: `🌿 PHOTOSYNTHESIS\n\nWhat: How plants make food using sunlight\n\nFormula:\nInput: Sunlight + Water + CO₂\nOutput: Glucose (food) + O₂\n\nWhere:\n🌱 In plant LEAVES\n🔵 Inside CHLOROPLASTS\n💚 Green pigment: CHLOROPHYLL\n\nTwo Stages:\n\n1️⃣ LIGHT REACTIONS\n🔆 Daytime only\n💡 Absorbs light energy\n💧 Splits water\n⚡ Makes ATP + NADPH\n\n2️⃣ DARK REACTIONS\n🌙 Day or night\n🔄 Uses ATP + NADPH\n🍬 Makes glucose from CO₂\n\nWhy Important:\n✅ Plants make own food\n✅ Produces OXYGEN\n✅ Removes CO₂\n✅ Base of food chains`,
                translation: `🌿 FOTOSINTEZ\n\nNima: O'simliklar quyosh yo'ri'dan oziq tayyorlash\n\nFormula:\nKIRADI: Yorug'i + Suv + CO₂\nCHIQADI: Glyukoza (oziq) + O₂\n\nQayerda:\n🌱 BARGLAR ichida\n🔵 XLOROPLAS ichida\n💚 Yeşil: XLOROFILL\n\nIkkita Bosqich:\n\n1️⃣ YORUG'I\n🔆 Kunduzi\n💡 Yorug'i so'radi\n💧 Suv ajratiladi\n⚡ ATP + NADPH yasaladi\n\n2️⃣ QO'RONG'I\n🌙 Kun/tun\n🍬 Glyukoza yasaladi\n\nMuhim:\n✅ O'simliklar oziq tayyorlaydi\n✅ Kislorod ishlab chiqaradi\n✅ CO₂ olib tashlaydi`
            };
        }

        return {
            text: `🔬 SCIENCE\n\nAsk about:\n💧 Water & Water Cycle\n⚡ Gravity & Forces\n🌿 Photosynthesis\n🫀 Human Body\n🧬 Biology\n🔭 Space\n\nExample: "What is water?"`,
            translation: `🔬 ILMIY FAN\n\nSo'ring:\n💧 Suv\n⚡ Gravitatsiya\n🌿 Fotosintez\n🫀 Tana\n🧬 Biologiya\n\nMisol: "Suv nima?"`
        };
    },

    improveEnglish(q) {
        if (q.includes('part of speech') || q.includes('noun') || q.includes('verb')) {
            return {
                text: `📚 PARTS OF SPEECH\n\n1️⃣ NOUN - Thing\ndog, teacher, book, happiness\n\n2️⃣ PRONOUN - Replacement\nI, you, he, she, it, we, they\n\n3️⃣ VERB - Action\nrun, eat, sleep, be, have\n\n4️⃣ ADJECTIVE - Descriptor\nbig, small, red, happy\nComes BEFORE noun: "big house"\n\n5️⃣ ADVERB - How/When/Where\nquickly, slowly, happily, well\nMany end in -ly\n\n6️⃣ PREPOSITION - Position\nin, on, under, between, before, after\n\n7️⃣ CONJUNCTION - Connector\nand, but, or, because, if, when\n\n8️⃣ INTERJECTION - Exclamation\nWow! Ouch! Hey! Oh! Yay!\n\nGAME:\n"The happy girl quickly ate cake"\n\n• The = Article\n• happy = ADJECTIVE\n• girl = NOUN\n• quickly = ADVERB\n• ate = VERB\n• cake = NOUN`,
                translation: `📚 NUTQ QISMLARI\n\n1️⃣ NOUN - NARSALAR\ndog, teacher, book\n\n2️⃣ PRONOUN - O'RNIGA\nI, you, he, she, it\n\n3️⃣ VERB - HARAKAT\nrun, eat, sleep, be\n\n4️⃣ ADJECTIVE - TAVSIF\nbig, small, red, happy\n\n5️⃣ ADVERB - QANDAY\nquickly, slowly, happily\n\n6️⃣ PREPOSITION - JOY\nin, on, under, between\n\n7️⃣ CONJUNCTION - ULANISH\nand, but, or, because\n\n8️⃣ INTERJECTION - AJAB\nWow! Ouch! Hey! Oh!`
            };
        }

        if (q.includes('write') || q.includes('paragraph')) {
            return {
                text: `✍️ HOW TO WRITE\n\nPARAGRAPH:\n1. Opening: Main idea\n2. Supporting: Details & examples\n3. Closing: Summary\n\nEXAMPLE:\n"I love soccer.\nIt keeps me healthy.\nI play with friends.\nSoccer is the best!"\n\nESSAY:\n1️⃣ Intro: Catch reader, state idea\n2️⃣ Body: Support main idea\n3️⃣ Conclusion: Summarize\n\nTIPS:\n💡 Show, don't tell\n❌ "Sad" → ✅ "Tears rolled down"\n💡 Vary sentence length\n💡 Read aloud\n💡 Use transitions: First, Then, Next\n💡 Show personality\n\nMISTAKES:\n❌ Run-on sentences\n❌ Fragments\n❌ Spelling errors`,
                translation: `✍️ YOZISH\n\nPARAGRAF:\n1. Ochuvchi: Asosiy g'oya\n2. Qo'llabquvvatlash: Tafsilot\n3. Yakunlovchi: Xulosa\n\nESSAY:\n1️⃣ Kirish: Kituvchini ozondalang\n2️⃣ Asosiy: Qo'llab-quvvatlang\n3️⃣ Xulosa: Umumiylashtiring\n\nMASLAHAT:\n💡 Ko'rsating\n💡 So'z turlatiring\n💡 Unbanning o'quy\n💡 Transitions: First, Then, Next\n💡 Harakter\n\nXATOLAR:\n❌ Uzun jumlalar\n❌ Tugallanmagan\n❌ Imlo`
            };
        }

        return {
            text: `📚 ENGLISH\n\nAsk about:\n• Parts of Speech\n• Writing Tips\n• Grammar\n• Vocabulary\n• Reading\n\nExample: "Explain nouns"`,
            translation: `📚 INGLIZ TILI\n\nSo'ring:\n• Nutq Qismlari\n• Yozish Maslahat\n• Grammatika\n• Leksika\n• O'qish\n\nMisol: "Noun nima?"`
        };
    },

    exploreGeography(q) {
        const capitals = {
            'france': 'Paris', 'japan': 'Tokyo', 'usa': 'Washington D.C.',
            'uk': 'London', 'china': 'Beijing', 'india': 'New Delhi',
            'egypt': 'Cairo', 'brazil': 'Brasília', 'uzbekistan': 'Tashkent'
        };

        for (const [country, capital] of Object.entries(capitals)) {
            if (q.includes(country)) {
                return {
                    text: `🏛️ CAPITAL: ${capital.toUpperCase()}\n\nCountry: ${country.toUpperCase()}\n\nWhat is a Capital?\nMain city where government sits\n\nWhy Important:\n✅ Government center\n✅ Laws made here\n✅ Often largest city\n✅ Historical sites\n✅ Cultural center\n\nRemember: Every country = ONE capital!`,
                    translation: `🏛️ POYTAXT: ${capital.toUpperCase()}\n\nDavlat: ${country.toUpperCase()}\n\nPoytaxt Nima?\nHukumat joylashgan asosiy shahar\n\nNima Uchun Muhim:\n✅ Hukumat markazi\n✅ Qonunlar qabul qilinadi\n✅ Eng katta shahar\n✅ Tarixiy joylar\n✅ Madaniyat markazi\n\nEslatma: Har davlatning BIR ta poytaxti!`
                };
            }
        }

        if (q.includes('continent')) {
            return {
                text: `🌍 7 CONTINENTS\n\n1️⃣ AFRICA - 54 countries, 1.4B people\n2️⃣ ANTARCTICA - Frozen, -100°C\n3️⃣ ASIA - LARGEST, 4.7B people!\n4️⃣ EUROPE - 50 countries, History & Art\n5️⃣ NORTH AMERICA - USA, Canada, Mexico\n6️⃣ OCEANIA - Australia, island nations\n7️⃣ SOUTH AMERICA - Amazon, 12 countries\n\nFacts:\n📊 Largest: Asia\n❄️ Coldest: Antarctica\n🏙️ Most people: Asia\n🗻 Highest: Mount Everest (Asia)`,
                translation: `🌍 7 TA QIT'A\n\n1️⃣ AFRIKA - 54 davlat\n2️⃣ ANTARKTIDA - Muzga qoplangan\n3️⃣ ASIYO - ENG KATTA!\n4️⃣ YEVROPA - 50 davlat\n5️⃣ SHIMOLIY AMERIKA - USA, Canada\n6️⃣ OKEANIYA - Avstraliya\n7️⃣ JANUBIY AMERIKA - Amazon\n\nFaktlar:\n📊 Eng Katta: Asiyo\n❄️ Eng Sovuq: Antarktida\n🏙️ Eng Ko'p Aholi: Asiyo`
            };
        }

        if (q.includes('ocean')) {
            return {
                text: `🌊 5 OCEANS\n\n1️⃣ PACIFIC - LARGEST, 165M km²\n   Ring of Fire, Mariana Trench\n\n2️⃣ ATLANTIC - 106M km²\n   Between Europe & Americas\n\n3️⃣ INDIAN - 70.6M km²\n   Coral reefs, Monsoon winds\n\n4️⃣ ARCTIC - 14M km² (coldest!)\n   Polar bears, ice floes\n\n5️⃣ SOUTHERN - 21M km²\n   Around Antarctica, Penguins!\n\nFacts:\n💧 97% of Earth's water\n🐟 200,000+ species\n🫧 Produces 50% of O₂\n🌍 Regulates climate`,
                translation: `🌊 5 TA OKEAN\n\n1️⃣ TINCH - ENG KATTA\n   165M km²\n\n2️⃣ ATLANTIKA - 106M km²\n   Yevropa va Amerika orasida\n\n3️⃣ HIND - 70.6M km²\n   Marjon riflar\n\n4️⃣ ARKTIKA - 14M km²\n   Qotir ayilar\n\n5️⃣ JANUBIY - 21M km²\n   Pingvinlar!\n\nFaktlar:\n💧 97% suv\n🐟 200,000+ tur\n🫧 O₂ ishlab chiqaradi\n🌍 Iqlim nazorati`
            };
        }

        return {
            text: `🌍 GEOGRAPHY\n\nAsk about:\n🗺️ Capitals\n🌏 Continents\n🌊 Oceans\n🏔️ Mountains\n🏛️ Landmarks\n\nExample: "Capital of France?"`,
            translation: `🌍 GEOGRAFIYA\n\nSo'ring:\n🗺️ Poytaxtlar\n🌏 Qit'alar\n🌊 Okeanlar\n🏔️ Tog'lar\n🏛️ Yodgorliklari\n\nMisol: "Frantsiya poytaxti?"`
        };
    },

    getGenericResponse() {
        return {
            text: `👋 HELLO!\n\nI'm RAIB - Your AI Learning Buddy!\n\n📚 I help with:\n📖 MATH\n📚 ENGLISH  \n🔬 SCIENCE\n🌍 GEOGRAPHY\n\nSelect a subject and ask me!\n\nExamples:\n• Math: "5+3?"\n• English: "Parts of speech?"\n• Science: "What is water?"\n• Geography: "Capital of France?"\n\nReady to help! 🚀`,
            translation: `👋 SALOM!\n\nMen RAIB - Sizning AI O'qituvchi!\n\n📚 Yordam bera olaman:\n📖 MATEMATIKA\n📚 INGLIZ TILI\n🔬 ILMIY FAN\n🌍 GEOGRAFIYA\n\nFanni tanlang va so'ring!\n\nMisollar:\n• Matematika: "5+3?"\n• Ingliz: "Nutq qismlari?"\n• Ilm: "Suv nima?"\n• Geografiya: "Frantsiya poytaxti?"\n\nTayyor! 🚀`
        };
    },

    addMessage(content, sender = 'ai') {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}-message`;

        let textContent = '';
        let translationContent = '';

        if (typeof content === 'object' && content !== null) {
            textContent = content.text || '';
            translationContent = content.translation || '';
        } else {
            textContent = content || '';
        }

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = textContent.split('\n').join('<br>');

        msgDiv.appendChild(contentDiv);

        if (sender === 'ai') {
            const ttsBtn = document.createElement('button');
            ttsBtn.className = 'tts-btn';
            ttsBtn.innerHTML = '🔊';
            ttsBtn.onclick = () => this.speakText(textContent.replace(/\n/g, ' '), ttsBtn);
            msgDiv.appendChild(ttsBtn);

            if (translationContent) {
                const sepDiv = document.createElement('div');
                sepDiv.className = 'translation-separator';
                msgDiv.appendChild(sepDiv);

                const translationDiv = document.createElement('div');
                translationDiv.className = 'translation-text';
                translationDiv.innerHTML = '<strong>O\'zbekcha:</strong><br>' + translationContent.split('\n').join('<br>');
                msgDiv.appendChild(translationDiv);
            }
        }

        this.dom.chatArea.appendChild(msgDiv);
        this.scrollToBottom();
    },

    showTypingIndicator() {
        const id = 'typing-' + Date.now();
        const div = document.createElement('div');
        div.className = 'message ai-message typing-indicator';
        div.id = id;
        div.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
        this.dom.chatArea.appendChild(div);
        this.scrollToBottom();
        return id;
    },

    removeTypingIndicator(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    },

    scrollToBottom() {
        setTimeout(() => {
            this.dom.chatArea.scrollTop = this.dom.chatArea.scrollHeight;
        }, 0);
    },

    speakText(text, btn) {
        if ('speechSynthesis' in window) {
            const synth = window.speechSynthesis;
            if (synth.speaking) synth.cancel();
            if (btn.classList.contains('speaking')) {
                btn.classList.remove('speaking');
                btn.innerHTML = '🔊';
                return;
            }

            const utterance = new SpeechSynthesisUtterance(text);
            utterance.onstart = () => {
                btn.classList.add('speaking');
                btn.innerHTML = '⏹️';
            };
            utterance.onend = () => {
                btn.classList.remove('speaking');
                btn.innerHTML = '🔊';
            };
            synth.speak(utterance);
        }
    },

    initializeSpeechRecognition() {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
            this.dom.micBtn.style.display = 'none';
            return;
        }

        const recognition = new SR();
        recognition.lang = 'en-US';

        this.dom.micBtn.addEventListener('click', () => {
            if (this.dom.micBtn.classList.contains('listening')) {
                recognition.stop();
            } else {
                recognition.start();
            }
        });

        recognition.onstart = () => {
            this.dom.micBtn.classList.add('listening');
        };

        recognition.onend = () => {
            this.dom.micBtn.classList.remove('listening');
        };

        recognition.onresult = (event) => {
            this.dom.questionInput.value = event.results[0][0].transcript;
        };
    }
};

document.addEventListener('DOMContentLoaded', () => {
    EducationAI.init();
});
