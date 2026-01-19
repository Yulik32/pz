//Разработчик Филатова Ю.Д.

const vacancies = [
    {
        id: 1,
        title: "Электромонтер по ремонту и обслуживанию электрооборудования",
        experience: "Без опыта работы",
        salary: "От 35 000 до 55 000 ₽",
        description: "• Техническое обслуживание; \n• Выполнение среднего и текущего ремонтов электрооборудования.",
        category: "beginner",
        type: "technical",
        image: "electromonter.png"
    },
    {
        id: 2,
        title: "Слесарь-ремонтник",
        experience: "Без опыта работы",
        salary: "От 35 000 до 50 000 ₽",
        description: "• Выполнять разбор, ремонт, сборку и испытание узлов и механизмов;\n• Выполнять средний и текущий ремонт оборудования;\n• Выполнять план.",
        category: "beginner",
        type: "technical",
        image: "slesar_remontnik.png"
    },
    {
        id: 3,
        title: "Слесарь механосборочных работ",
        experience: "Обучение на рабочем месте",
        salary: "От 35 000 до 45 000 ₽",
        description: "• Сортировка; \n• Комплектация; \n• Сборка подшипников; \n• Выполнение производственного задания.",
        category: "training",
        type: "technical",
        image: "slesar_montazh.png"
    },
    {
        id: 4,
        title: "Шлифовщик",
        experience: "Обучение на рабочем месте",
        salary: "От 37 000 до 45 000 ₽",
        description: "• Обработка колец;\n• Установка и правка шлифовальных кругов;\n• Контроль качества промывки деталей.",
        category: "training",
        type: "technical",
        image: "shlifovshik.png"
    },
    {
        id: 5,
        title: "Наладчик станков с программным управлением",
        experience: "От 1 года",
        salary: "От 40 000 до 55 000 ₽",
        description: "• Производить наладку шлифовальных станков;\n• Устанавливать технологическую последовательность и режимы обработки;\n• Выполнять самоконтроль качества продукции;\n• Определить износ шлифовальных кругов;\n• Сдавать в ремонт станки, принимать их после ремонта;\n• Контролировать подачу СОЖ.",
        category: "experience",
        type: "technical",
        image: "naladchik_cnc.png"
    },
    {
        id: 6,
        title: "Наладчик агрегатных станков и автоматических линий",
        experience: "От 1 года",
        salary: "От 40 000 до 55 000 ₽",
        description: "• Наладка станка согласно технологической карты;\n• Установка технологической последовательности и режимов обработки;\n• Определение износа шлифовальных кругов по внешнему виду и чистоте обрабатываемой поверхности.",
        category: "experience",
        type: "technical",
        image: "naladchik_avtomat.png"
    },
    {
        id: 7,
        title: "Слесарь КИПиА",
        experience: "От 1 года",
        salary: "От 32 000 ₽",
        description: "• Ремонт, обслуживание средств измерения и автоматики;\n• Выполнение плана.",
        category: "experience",
        type: "technical",
        image: "slesar_kipia.png"
    },
    {
        id: 8,
        title: "Кузнец-штамповщик",
        experience: "Обучение на рабочем месте",
        salary: "От 30 000 до 46 000 ₽",
        description: "• Горячая штамповка деталей;\n• Крепление и регулировка штампов;\n• Очистка и смазка штампов;\n• Осадка, высадка, вытяжка, отрубка металла;\n• Переналадка оборудования;\n• Выполнение плана.",
        category: "training",
        type: "technical",
        image: "kuznets_shtampovshik.png"
    },
    {
        id: 9,
        title: "Стропальщик",
        experience: "Обучение на рабочем месте",
        salary: "От 26 000 ₽",
        description: "• Погрузка, разгрузка грузов с помощью крана.",
        category: "training",
        type: "technical", 
        image: "stropal.png"
    },
    {
        id: 10,
        title: "Токарь-полуавтоматчик",
        experience: "Обучение на рабочем месте",
        salary: "От 40 000 ₽",
        description: "• Работа на токарных полуавтоматических станках.",
        category: "training",
        type: "technical",
        image: "tokar_polyavtomat.png"
    },
    {
        id: 11,
        title: "Токарь",
        experience: "Обучение на рабочем месте",
        salary: "От 40 000 ₽",
        description: "• Работа на универсальных станках.",
        category: "training",
        type: "technical",
        image: "tokar.png"
    },
    {
        id: 12,
        title: "Оператор станков с программным управлением",
        experience: "От 1 года",
        salary: "От 30 000 ₽",
        description: "• Резка металла на мерные заготовки.",
        category: "experience",
        type: "technical", 
        image: "oper_stank_programm_ypr.png"
    },
    {
        id: 13,
        title: "Наладчик токарных станков автоматов и полуавтоматов",
        experience: "От 1 года",
        salary: "От 50 000 ₽",
        description: "• Наладка, подладка оборудования;\n• Настройка на новый тип и др.",
        category: "experience",
        type: "technical",
        image: "nal_tok_st.png"
    },
    {
        id: 14,
        title: "Станочник широкого профиля",
        experience: "Обучение на рабочем месте",
        salary: "От 30 000 ₽",
        description: "• Выполнять обработку заготовок, деталей;\n• Проверять качество обработки деталей.",
        category: "training",
        type: "technical",
        image: "st_shir_prof.png"
    },
    {
        id: 15,
        title: "Навесчик заготовок",
        experience: "Обучение на рабочем месте",
        salary: "От 23 000 ₽",
        description: "• Подготовка резиновых уплотнений для подшипников.",
        category: "training",
        type: "technical", 
        image: "naves.png"
    },

    {
        id: 16,
        title: "Инженер-проектировщик (строительство)",
        experience: "От 1 года",
        salary: "От 32 000 ₽",
        description: "• Разработка проектной документации;\n• Проектирование;\n• Выполнение поручений руководителя проекта.",
        category: "experience",
        type: "engineering",
        image: "inzhener_proektirovshik.png"
    },
    {
        id: 17,
        title: "Инженер-проектировщик (электроснабжение)",
        experience: "От 1 года",
        salary: "От 32 000 ₽",
        description: "• разрабатывать в соответствии с действующими нормами и правилами рабочие чертежи радела (части) Электроснабжение и оборудование проекта по техническому перевооружению, расширению, реконструкции и новому подразделений и объектов.",
        category: "experience",
        type: "engineering",
        image: "inzhener_proektirovshik_el.png"
    },
    {
        id: 18,
        title: "Инженер-проектировщик (тепло/водоснабжение)",
        experience: "От 1 года",
        salary: "От 32 000 ₽",
        description: "• разрабатывать в соответствии с действующими нормами и правилами рабочие чертежи радела (части) Тепло/водоснабжение и оборудование проекта по техническому перевооружению, расширению, реконструкции и новому подразделений и объектов.",
        category: "experience",
        type: "engineering",
        image: "inzhener_proektirovshik_tep.png"
    },
    {
        id: 19,
        title: "Кровельщик по кровлям",
        experience: "От 2 лет",
        salary: "От 45 000 ₽",
        description: "• Покрытие рулонными и штучными кровельными материалами крыш.",
        category: "experience",
        type: "technical", 
        image: "krovl.png"
    },
    {
        id: 20,
        title: "Контролер станочных и слесарных работ",
        experience: "Обучение на рабочем месте",
        salary: "От 25 000 ₽",
        description: "• Контроль качества материалов (проверка колец);\n• Приемка подшипников, упаковка, проверка качества продукции.",
        category: "training",
        type: "technical", 
        image: "kontr_stan.png"
    },
    {
        id: 21,
        title: "Газовщик",
        experience: "От 1 года",
        salary: "От 40 000 ₽",
        description: "• Обслуживание газовых установок.",
        category: "experience",
        type: "technical", 
        image: "gazz.png"
    },
    {
        id: 22,
        title: "Уборщик производственных и служебных помещений",
        experience: "Без опыта работы",
        salary: "От 24 000 ₽",
        description: "• Уборка помещений на предприятии.",
        category: "beginner",
        type: "technical",
        image: "ybor.png"
    },
    {
        id: 23,
        title: "Столяр",
        experience: "От 1 года",
        salary: "От 35 000 ₽",
        description: "• Изготовление и установка дверей, окон;\n• Замена напольного покрытия.",
        category: "experience",
        type: "technical", 
        image: "stolar.png"
    },
    {
        id: 24,
        title: "Термист",
        experience: "Без опыта работы",
        salary: "От 27 000 ₽",
        description: "• Термическая обработка колец подшипника.",
        category: "beginner",
        type: "technical", 
        image: "termist.png"
    },
    {
        id: 25,
        title: "Вед. инженер-конструктор КТ отдела",
        experience: "От 1 года",
        salary: "От 40 000 ₽",
        description: "• Проектировать и разрабатывать конструкторскую документацию на технологическую оснастку для выполнения технологических процессов: токарной, фрезерной, сверлильной, слесарной обработки деталей подшипников;\n• Разрабатывать и оформлять чертежи на прозрачной бумаге (кальке) в увеличенном масштабе на профильные элементы деталей технологической оснастки и средств измерений для использования на оптических профилешлифовальных станках;\n• Проектировать и разрабатывать КД на технологическую оснастку второго порядка для выполнения технологических процессов изготовления изделий ремонтно-инструментального управления.",
        category: "experience",
        type: "engineering", 
        image: "ing_konstr.png"
    },
    {
        id: 26,
        title: "Главный специалист КТ отдела",
        experience: "Без опыта работы",
        salary: "От 40 000 ₽",
        description: "• Проектирование и разработка конструкторской документации на технологическую оснастку для выполнения технологических процессов;\n• Разработка нормативной и технологической документации.",
        category: "beginner",
        type: "engineering", 
        image: "gl_spec.png"
    },

    {
        id: 27,
        title: "Ведущий инженер-конструктор",
        experience: "От 3 лет",
        salary: "От 40 000 ₽",
        description: "• Разработка конструкторской документации на запасные части;\n• Проектирование ремонта гидравлической и пневматической аппаратуры;\n• Разработка деталей и узлов электрошпинделей;\n• Создание пресс-форм для резинотехнических изделий.",
        category: "experience",
        type: "engineering",
        image: "ved_ing_konstr.png"
    },
    {
        id: 28,
        title: "Мастер участка",
        experience: "От 1 года",
        salary: "От 46 000 ₽",
        description: "• Руководство бригадой рабочих;\n• Организация работ на металлообрабатывающем участке;\n• Выполнение плана выпуска продукции.",
        category: "experience",
        type: "technical",
        image: "master.png"
    }
];

// Функция для рендеринга вакансий
function render_vacancies(vacancies_to_render) {
    const grid = document.getElementById('vacancies_grid');
    grid.innerHTML = '';

    vacancies_to_render.forEach(vacancy => {
        const description_html = vacancy.description.split('\n').map(item =>
            item.trim().startsWith('•') ? `<li>${item.substring(1).trim()}</li>` : `<p>${item}</p>`
        ).join('');

        // Путь к изображению
        const image_path = vacancy.image ? `images/prof/${vacancy.image}` : 'images/prof/default.jpg';

        // Определяем, нужна ли кнопка "Далее..."
        // Проверяем количество символов или строк
        const char_count = vacancy.description.length;
        const needs_expand = char_count > 150; // Если больше 150 символов

        const card = document.createElement('div');
        card.className = 'vacancy_card';
        card.dataset.category = vacancy.category;
        card.dataset.type = vacancy.type;

        card.innerHTML = `
            <div class="vacancy_header" style="background-image: url('${image_path}');">
                <div class="header_overlay"></div>
                <h3 class="vacancy_title">${vacancy.title}</h3>
                <span class="vacancy_badge">${vacancy.experience}</span>
            </div>
            <div class="vacancy_body">
                <div class="vacancy_salary">${vacancy.salary}</div>
                
                <div class="vacancy_description">
                    <h4>Обязанности:</h4>
                    <div class="vacancy_description_content" id="desc_${vacancy.id}">
                        ${description_html.includes('<li>') ? `<ul>${description_html}</ul>` : description_html}
                    </div>
                    
                    ${needs_expand ? `
                    <button class="read_more_btn" onclick="toggle_description(${vacancy.id})" id="btn_${vacancy.id}">
                        <i class="fas fa-chevron-down"></i> Далее...
                    </button>
                    ` : ''}
                </div>
            </div>
            <div class="vacancy_footer">
                <div class="vacancy_actions">
                    <button class="btn_apply" onclick="apply_for_vacancy(${vacancy.id})">
                        <i class="fas fa-paper-plane"></i> Откликнуться
                    </button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

// Функция для переключения описания
function toggle_description(vacancy_id) {
    const content = document.getElementById(`desc_${vacancy_id}`);
    const button = document.getElementById(`btn_${vacancy_id}`);
    
    if (!content || !button) return;
    
    content.classList.toggle('expanded');
    button.classList.toggle('active');
    
    if (content.classList.contains('expanded')) {
        button.innerHTML = '<i class="fas fa-chevron-up"></i> Свернуть';
    } else {
        button.innerHTML = '<i class="fas fa-chevron-down"></i> Далее...';
    }
}

// Получение класса для опыта
function get_experience_class(experience) {
    if (experience.includes('Без опыта')) return 'beginner';
    if (experience.includes('Обучение')) return 'training';
    if (experience.includes('От')) return 'experience';
    return '';
}

// Фильтрация вакансий
function filter_vacancies(category) {
    const filter_tags = document.querySelectorAll('.filter_tag');
    filter_tags.forEach(tag => tag.classList.remove('active'));
    event.target.classList.add('active');

    let filtered = [];
    if (category === 'all') {
        filtered = vacancies;
    } else if (category === 'beginner') {
        filtered = vacancies.filter(v => v.experience.includes('Без опыта'));
    } else if (category === 'training') {
        filtered = vacancies.filter(v => v.experience.includes('Обучение'));
    } else if (category === 'experience') {
        filtered = vacancies.filter(v => v.experience.includes('От'));
    } else if (category === 'technical') {
        filtered = vacancies.filter(v => v.type === 'technical');
    } else if (category === 'engineering') {
        filtered = vacancies.filter(v => v.type === 'engineering');
    }

    render_vacancies(filtered);
}

// Отклик на вакансию
function apply_for_vacancy(id) {
    const vacancy = vacancies.find(v => v.id === id);
    alert(`Вы откликаетесь на вакансию: "${vacancy.title}"\n\nПожалуйста, отправьте резюме на email: ${vacancy.email || 'personal@vbf.ru'}\nИли позвоните по телефону: ${vacancy.phone || '(8172) 26-77-97'}`);
}

// Показать детали вакансии
function show_vacancy_details(id) {
    const vacancy = vacancies.find(v => v.id === id);
    const details = `
                Детальная информация о вакансии:
                
                Должность: ${vacancy.title}
                Требуемый опыт: ${vacancy.experience}
                Заработная плата: ${vacancy.salary}
                
                Основные обязанности:
                ${vacancy.description}
                
                Контакты для отклика:
                ${vacancy.phone ? `Телефон: ${vacancy.phone}` : ''}
                ${vacancy.email ? `Email: ${vacancy.email}` : ''}
                
                ${!vacancy.phone && !vacancy.email ? 'Для отклика используйте общие контакты отдела кадров' : ''}
            `;

    alert(details);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    render_vacancies(vacancies);

    // Добавляем обработчик нажатия Enter в поле поиска
    document.getElementById('search_input').addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            search_vacancies();
        }
    });
});

// Автоматическое обновление года в футере
document.addEventListener('DOMContentLoaded', function () {
    const yearElement = document.querySelector('.mini_footer');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = `©ЗАО «ВПЗ» ${currentYear}г.`;
    }
});