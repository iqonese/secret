/**
 * Said Tura & Gulbahra - Wedding Invitation JS
 */

// Multi-language Translation Dictionary
const TRANSLATIONS = {
    uz: {
        'nav-countdown': "Taklifnoma",
        'nav-details': "Tafsilotlar",
        'nav-rsvp': "Tasdiqlash",
        'music-tooltip': "Kuy ijro etish",
        'hero-subtitle': "TO'Y TAKLIFNOMASI",
        'hero-date': "Shanba, 25-Iyul, 2026",
        'hero-location': "Versal, Turkiston",
        'countdown-title': "Kunlarni sanab",
        'countdown-subtitle': "Biz siz bilan ushbu maxsus kunni baham ko'rishni orziqib kutamiz",
        'lbl-days': "Kun",
        'lbl-hours': "Soat",
        'lbl-minutes': "Daqiqa",
        'lbl-seconds': "Soniya",
        'details-title': "To'y tafsilotlari",
        'details-subtitle': "Bizning maxsus kunimiz haqida bilishingiz kerak bo'lgan hamma narsa",
        'venue-header': "Tadbir joyi",
        'venue-name': "Versal Restorani",
        'venue-address': "Turkiston, Qozog'iston",
        'venue-time': "To'y oqshomi soat 20:00 da boshlanadi",
        'venue-link': "2GIS Xaritada ko'rish",
        'dress-header': "Libos uslubi",
        'dress-title': "Klassik va Kechki uslub",
        'dress-desc': "Erkaklar uchun klassik kostyum, ayollar uchun esa nafis kechki ko'ylak kiyib kelishingizni so'raymiz.",
        'schedule-header': "Tadbirlar jadvali",
        'schedule-event': "To'y oqshomi tantanasi",
        'schedule-desc': "Bizni Versal restoranida to'y oqshomida kutib oling. Kechki ovqat, raqslar va unutilmas lahzalar.",
        'rsvp-title': "Taklifnomani tasdiqlash",
        'rsvp-sub': "Iltimos, javobingizni 15-iyungacha yuboring",
        'form-name': "To'liq ismingiz",
        'form-email': "Elektron pochta manzili",
        'form-attendance': "Tadbirda ishtirok etasizmi?",
        'form-accept': "Jon deb kelaman",
        'form-decline': "Afsuski kelolmayman",
        'form-guests': "Mehmonlar soni",
        'form-submit': "Javobni yuborish",
        'success-title': "Rahmat!",
        'success-msg': "Sizning javobingiz saqlandi. Biz sizni ko'rishdan juda xursand bo'lamiz!",
        'summary-title': "Sizning RSVP ma'lumotlaringiz",
        'summary-name': "Ism:",
        'summary-status': "Holat:",
        'summary-guests': "Mehmonlar:",
        'summary-edit': "Javobni tahrirlash",
        'footer-quote': "Va bularning eng buyugi sevgidir.",
        'footer-credits': "Barcha huquqlar himoyalangan."
    },
    kk: {
        'nav-countdown': "Шақыру",
        'nav-details': "Той егжей-тегжейі",
        'nav-rsvp': "Жауап беру",
        'music-tooltip': "Әуенді қосу",
        'hero-subtitle': "ҮЙЛЕНУ ТОЙЫНА ШАҚЫРУ",
        'hero-date': "Сенбі, 25 шілде, 2026",
        'hero-location': "Версаль, Түркістан",
        'countdown-title': "Күндерді санау",
        'countdown-subtitle': "Біз сізбен осы ерекше күнді бөлісуді асыға күтеміз",
        'lbl-days': "Күн",
        'lbl-hours': "Сағат",
        'lbl-minutes': "Минут",
        'lbl-seconds': "Секунд",
        'details-title': "Той мәліметтері",
        'details-subtitle': "Үйлену тойы туралы білуіңіз керек барлық ақпарат",
        'venue-header': "Өтетін орны",
        'venue-name': "Версаль мейрамханасы",
        'venue-address': "Түркістан, Қазақстан",
        'venue-time': "Той кеші сағат 20:00-де басталады",
        'venue-link': "2GIS картасынан көру",
        'dress-header': "Киім үлгісі",
        'dress-title': "Классикалық және Кешкі стиль",
        'dress-desc': "Ерлер үшін классикалық костюм, ал әйелдер үшін кешкі көйлек киіп келуді сұраймыз.",
        'schedule-header': "Той бағдарламасы",
        'schedule-event': "Үйлену тойының салтанаты",
        'schedule-desc': "Біңізді Версаль мейрамханасында той кешінде күтеміз. Кешкі ас, би және ұмытылмас сәттер.",
        'rsvp-title': "Шақыруды растау",
        'rsvp-sub': "Жауапты 15 маусымға дейін жолдауыңызды сұраймыз",
        'form-name': "Толық аты-жөніңіз",
        'form-email': "Электрондық пошта",
        'form-attendance': "Тойға келесіз бе?",
        'form-accept': "Қуана келемін",
        'form-decline': "Өкінішке орай келе алмаймын",
        'form-guests': "Қонақтар саны",
        'form-submit': "Жауапты жіберу",
        'success-title': "Рақмет!",
        'success-msg': "Жауабыңыз сақталды. Сізді тойымызда көруге өте қуаныштымыз!",
        'summary-title': "Сіздің RSVP мәліметтеріңіз",
        'summary-name': "Аты:",
        'summary-status': "Мәртебесі:",
        'summary-guests': "Қонақтар:",
        'summary-edit': "Түзету",
        'footer-quote': "Ал бұлардың ең ұлысы — махаббат.",
        'footer-credits': "Барлық құқықтар қорғалған."
    },
    ru: {
        'nav-countdown': "Приглашение",
        'nav-details': "Детали",
        'nav-rsvp': "Подтвердить",
        'music-tooltip': "Воспроизвести музыку",
        'hero-subtitle': "СВАДЕБНОЕ ПРИГЛАШЕНИЕ",
        'hero-date': "Суббота, 25 июля, 2026",
        'hero-location': "Версаль, Туркестан",
        'countdown-title': "Обратный отсчет",
        'countdown-subtitle': "Мы с нетерпением ждем возможности разделить этот день с вами",
        'lbl-days': "Дней",
        'lbl-hours': "Часов",
        'lbl-minutes': "Минут",
        'lbl-seconds': "Секунд",
        'details-title': "Детали торжества",
        'details-subtitle': "Все, что вам нужно знать о нашем знаменательном дне",
        'venue-header': "Место проведения",
        'venue-name': "Ресторан Версаль",
        'venue-address': "Туркестан, Казахстан",
        'venue-time': "Свадебный вечер начнется ровно в 20:00",
        'venue-link': "Посмотреть на карте 2GIS",
        'dress-header': "Дресс-код",
        'dress-title': "Классический и вечерний стиль",
        'dress-desc': "Для мужчин — классический костюм, для женщин — вечернее платье.",
        'schedule-header': "Программа вечера",
        'schedule-event': "Свадебный праздничный вечер",
        'schedule-desc': "Ждем вас в ресторане Версаль на праздновании нашей свадьбы. Ужин, танцы и море воспоминаний.",
        'rsvp-title': "Подтверждение присутствия",
        'rsvp-sub': "Пожалуйста, ответьте до 15 июня 2026",
        'form-name': "Ваше полное имя",
        'form-email': "Адрес эл. почты",
        'form-attendance': "Планируете ли вы присутствовать?",
        'form-accept': "С радостью приму приглашение",
        'form-decline': "К сожалению, не смогу присутствовать",
        'form-guests': "Количество гостей",
        'form-submit': "Отправить ответ",
        'success-title': "Спасибо!",
        'success-msg': "Ваш ответ успешно сохранен. Мы будем счастливы разделить с вами этот праздник!",
        'summary-title': "Детали вашего ответа",
        'summary-name': "Имя:",
        'summary-status': "Статус:",
        'summary-guests': "Гостей:",
        'summary-edit': "Редактировать",
        'footer-quote': "А величайшая из них — любовь.",
        'footer-credits': "Все права защищены."
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initNavbar();
    initScrollAnimations();
    initCountdown();
    initRSVP();
    initAudioSynth();
    initLanguageSwitcher();
});

/* ==========================================================================
   PAGE LOADER
   ========================================================================== */
function initLoader() {
    const loader = document.getElementById('pageLoader');
    const heroBg = document.querySelector('.hero-bg');
    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('fade-out');
            
            if (heroBg) {
                heroBg.style.transform = 'scale(1)';
            }
            
            const heroItems = document.querySelectorAll('#hero .reveal-item');
            heroItems.forEach(item => {
                item.classList.add('revealed');
            });
        }, 800);
    });
}

/* ==========================================================================
   NAVBAR & MOBILE NAVIGATION
   ========================================================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('open');
        mobileMenu.classList.toggle('open');
        document.body.classList.toggle('no-scroll');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('open');
            mobileMenu.classList.remove('open');
            document.body.classList.remove('no-scroll');
        });
    });
}

/* ==========================================================================
   SCROLL REVEALS & HERO PARALLAX
   ========================================================================== */
function initScrollAnimations() {
    const sections = document.querySelectorAll('.reveal-section');
    const heroBg = document.querySelector('.hero-bg');
    
    window.addEventListener('scroll', () => {
        if (heroBg && window.scrollY < window.innerHeight) {
            const scrollPos = window.scrollY;
            heroBg.style.transform = `scale(${1 + scrollPos * 0.0003}) translateY(${scrollPos * 0.15}px)`;
        }
    });

    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                const childItems = entry.target.querySelectorAll('.reveal-item');
                childItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('revealed');
                    }, index * 100);
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

/* ==========================================================================
   COUNTDOWN TIMER (July 25, 2026)
   ========================================================================== */
function initCountdown() {
    const weddingDate = new Date('July 25, 2026 20:00:00').getTime();
    
    const daysVal = document.getElementById('days');
    const hoursVal = document.getElementById('hours');
    const minutesVal = document.getElementById('minutes');
    const secondsVal = document.getElementById('seconds');
    
    function updateCountdown() {
        const now = new Date().getTime();
        const timeLeft = weddingDate - now;
        
        if (timeLeft <= 0) {
            daysVal.innerText = '00';
            hoursVal.innerText = '00';
            minutesVal.innerText = '00';
            secondsVal.innerText = '00';
            return;
        }
        
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        daysVal.innerText = days < 10 ? '0' + days : days;
        hoursVal.innerText = hours < 10 ? '0' + hours : hours;
        minutesVal.innerText = minutes < 10 ? '0' + minutes : minutes;
        secondsVal.innerText = seconds < 10 ? '0' + seconds : seconds;
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

/* ==========================================================================
   RSVP FORM WITH 3D CARD FLIP
   ========================================================================== */
function initRSVP() {
    const rsvpForm = document.getElementById('rsvpForm');
    const rsvpFlipCard = document.getElementById('rsvpFlipCard');
    const rsvpSubmitBtn = document.getElementById('rsvpSubmitBtn');
    const rsvpResetBtn = document.getElementById('rsvpResetBtn');
    
    const attendanceInputs = document.querySelectorAll('input[name="attendance"]');
    const guestsContainer = document.getElementById('guestsSelectContainer');
    
    const summaryName = document.getElementById('summaryName');
    const summaryStatus = document.getElementById('summaryStatus');
    const summaryGuests = document.getElementById('summaryGuests');
    const summaryGuestsRow = document.getElementById('summaryGuestsRow');

    attendanceInputs.forEach(input => {
        input.addEventListener('change', (e) => {
            if (e.target.value === 'decline') {
                guestsContainer.classList.add('hidden');
            } else {
                guestsContainer.classList.remove('hidden');
            }
        });
    });

    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('rsvpName').value.trim();
        const isAttending = document.querySelector('input[name="attendance"]:checked').value === 'accept';
        const guests = document.getElementById('rsvpGuests').value;
        
        rsvpSubmitBtn.classList.add('loading');
        rsvpSubmitBtn.disabled = true;

        const payload = { 
            name, 
            attendance: isAttending ? 'accept' : 'decline', 
            guests: isAttending ? guests : '0'
        };

        const handleSuccess = () => {
            const currentLang = localStorage.getItem('wedding_lang') || 'uz';
            summaryName.innerText = name;
            
            if (isAttending) {
                summaryStatus.innerText = currentLang === 'uz' ? 'Jon deb kelaman' : (currentLang === 'kk' ? 'Қуана келемін' : 'С радостью приму приглашение');
                summaryGuestsRow.style.display = 'flex';
                summaryGuests.innerText = guests;
            } else {
                summaryStatus.innerText = currentLang === 'uz' ? 'Afsuski kelolmayman' : (currentLang === 'kk' ? 'Өкінішке орай келе алмаймын' : 'К сожалению, не смогу присутствовать');
                summaryGuestsRow.style.display = 'none';
            }

            rsvpFlipCard.classList.add('flipped');
            rsvpSubmitBtn.classList.remove('loading');
            rsvpSubmitBtn.disabled = false;
        };

        if (window.location.protocol === 'file:') {
            try {
                if (payload.attendance === 'accept') {
                    const localData = localStorage.getItem('rsvps') ? JSON.parse(localStorage.getItem('rsvps')) : [];
                    payload.timestamp = new Date().toISOString();
                    localData.push(payload);
                    localStorage.setItem('rsvps', JSON.stringify(localData, null, 2));
                }
            } catch(e) {
                console.error("Local storage saving failed", e);
            }
            setTimeout(handleSuccess, 1000);
        } else {
            fetch('/api/rsvp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    handleSuccess();
                } else {
                    alert('Error saving RSVP. Please try again.');
                    rsvpSubmitBtn.classList.remove('loading');
                    rsvpSubmitBtn.disabled = false;
                }
            })
            .catch(err => {
                console.error("Server submission failed, falling back to local storage...", err);
                try {
                    if (payload.attendance === 'accept') {
                        const localData = localStorage.getItem('rsvps') ? JSON.parse(localStorage.getItem('rsvps')) : [];
                        payload.timestamp = new Date().toISOString();
                        localData.push(payload);
                        localStorage.setItem('rsvps', JSON.stringify(localData, null, 2));
                    }
                } catch(e) {}
                handleSuccess();
            });
        }
    });

    rsvpResetBtn.addEventListener('click', () => {
        rsvpFlipCard.classList.remove('flipped');
    });
}

/* ==========================================================================
   MUSIC PLAYER — Ed Sheeran: Perfect
   ========================================================================== */
function initAudioSynth() {
    const musicWidget = document.getElementById('musicWidget');
    const musicToggleBtn = document.getElementById('musicToggleBtn');

    const audio = new Audio('assets/perfect.mp3');
    audio.loop = true;
    audio.volume = 0;

    let isPlaying = false;
    let fadeInterval = null;

    function fadeTo(targetVolume, duration, onDone) {
        clearInterval(fadeInterval);
        const steps = 40;
        const stepTime = duration / steps;
        const delta = (targetVolume - audio.volume) / steps;
        fadeInterval = setInterval(() => {
            audio.volume = Math.min(1, Math.max(0, audio.volume + delta));
            if ((delta > 0 && audio.volume >= targetVolume) ||
                (delta < 0 && audio.volume <= targetVolume)) {
                audio.volume = targetVolume;
                clearInterval(fadeInterval);
                if (onDone) onDone();
            }
        }, stepTime);
    }

    function startMusic() {
        audio.play().then(() => {
            isPlaying = true;
            musicWidget.classList.add('playing');
            fadeTo(0.75, 2000);
        }).catch(() => {});
    }

    function stopMusic() {
        fadeTo(0, 1000, () => {
            audio.pause();
            audio.currentTime = 0;
        });
        isPlaying = false;
        musicWidget.classList.remove('playing');
    }

    musicToggleBtn.addEventListener('click', () => {
        if (isPlaying) {
            stopMusic();
        } else {
            startMusic();
        }
    });
}

/* ==========================================================================
   LANGUAGE SWITCHER LOGIC
   ========================================================================== */
function initLanguageSwitcher() {
    const langBtns = document.querySelectorAll('.lang-btn');
    
    function setLanguage(lang) {
        localStorage.setItem('wedding_lang', lang);
        
        langBtns.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = TRANSLATIONS[lang][key];
            if (translation) {
                if (el.tagName === 'LABEL') {
                    el.innerText = translation;
                } else {
                    el.innerHTML = translation;
                }
            }
        });
        
        document.documentElement.lang = lang;
    }
    
    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.currentTarget.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
    
    const savedLang = localStorage.getItem('wedding_lang') || 'uz';
    setLanguage(savedLang);
}
