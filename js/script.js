// بيانات المنصات التعليمية لعام 2026
const linksData = [
    {
        id: 1,
        title: "بوابة وزارة التربية والتعليم",
        description: "الموقع الرسمي لوزارة التربية والتعليم المصرية مع الموارد والإعلانات والخدمات",
        category: "official",
        icon: "fas fa-university",
        url: "http://www.moe.gov.eg/"
    },
    {
        id: 2,
        title: "بنك المعرفة المصري",
        description: "مكتبة رقمية شاملة مع موارد تعليمية لجميع المستويات الأكاديمية",
        category: "resources",
        icon: "fas fa-book",
        url: "http://www.ekb.eg/"
    },
    {
        id: 3,
        title: "نظام إدارة التعلم الوطني",
        description: "منصة مركزية لتقديم المناهج وتقييم الطلاب",
        category: "platform",
        icon: "fas fa-graduation-cap",
        url: "http://lms.ekb.eg"
    },
    {
        id: 4,
        title: "الفصول الدراسية الرقمية",
        description: "فصول افتراضية تفاعلية مع أدوات تعاون في الوقت الفعلي",
        category: "platform",
        icon: "fas fa-laptop",
        url: "https://classroom.edu.eg"
    },
    {
        id: 5,
        title: "منصة الدراسة المصرية",
        description: "موارد تعليمية ذاتية ومواد تدريبية لجميع المواد",
        category: "resources",
        icon: "fas fa-book-reader",
        url: "https://study.ekb.eg"
    },
    {
        id: 6,
        title: "شبكة البث التعليمي",
        description: "محتوى تعليمي مباشر ومسجل من معلمين خبراء",
        category: "media",
        icon: "fas fa-video",
        url: "https://stream.moe.gov.eg"
    },
    {
        id: 7,
        title: "بيئة التعلم الافتراضية",
        description: "مساحات تعلم رقمية متقدمة مع مسارات تعليمية مخصصة",
        category: "platform",
        icon: "fas fa-chalkboard-teacher",
        url: "https://vle.edu.eg"
    },
    {
        id: 8,
        title: "مركز التعليم المصري",
        description: "بوابة مركزية تربط جميع الخدمات والموارد التعليمية",
        category: "official",
        icon: "fas fa-university",
        url: "https://eduhub.moe.gov.eg"
    },
    {
        id: 9,
        title: "قناة الوسائط التعليمية",
        description: "فيديوهات تعليمية عالية الجودة ودروس لجميع المواد",
        category: "media",
        icon: "fab fa-youtube",
        url: "https://www.youtube.com/c/EgyptEducation"
    },
    {
        id: 10,
        title: "شبكة التعليم المصرية",
        description: "شبكة البث التعليمي الرسمية مع محتوى متوافق مع المناهج",
        category: "media",
        icon: "fab fa-youtube",
        url: "https://www.youtube.com/c/EgyptianEducational"
    },
    {
        id: 11,
        title: "بوابة تعليم العلوم والتكنولوجيا",
        description: "موارد للعلوم والتكنولوجيا والهندسة والفنون والرياضيات",
        category: "resources",
        icon: "fas fa-atom",
        url: "https://steam.edu.eg"
    }
];

// DOM Elements
const linksContainer = document.getElementById('links-grid');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const gridViewBtn = document.getElementById('grid-view');
const listViewBtn = document.getElementById('list-view');
const linksHeader = document.querySelector('.links-header h2');

// Current state
let currentView = 'grid';
let searchQuery = '';

// Initialize the app
function init() {
    renderLinks();
    setupEventListeners();
}

// Render links based on search query
function renderLinks() {
    // Clear the container
    linksContainer.innerHTML = '';
    
    // Filter links based on search query
    let filteredLinks = linksData;
    
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filteredLinks = filteredLinks.filter(link => 
            link.title.toLowerCase().includes(query) || 
            link.description.toLowerCase().includes(query)
        );
    }
    
    // Update the container class based on current view
    linksContainer.className = currentView === 'grid' ? 'links-grid' : 'links-list';
    
    // Render each link
    filteredLinks.forEach(link => {
        const linkCard = document.createElement('div');
        linkCard.className = 'link-card';
        
        linkCard.innerHTML = `
            <div class="icon">
                <i class="${link.icon}"></i>
            </div>
            <div class="content">
                <h3>${link.title}</h3>
                <p>${link.description}</p>
                <a href="${link.url}" class="link" target="_blank">
                    زيارة <i class="fas fa-external-link-alt"></i>
                </a>
            </div>
        `;
        
        linksContainer.appendChild(linkCard);
    });
    
    // Update header
    updateHeader(filteredLinks.length);
}

// Update the header with the count
function updateHeader(count) {
    linksHeader.textContent = `المنصات التعليمية (${count})`;
}

// Set up event listeners
function setupEventListeners() {
    // Search functionality
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    
    // Header hide on scroll
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > lastScrollY) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        lastScrollY = window.scrollY;
    });
    
    // View toggle
    gridViewBtn.addEventListener('click', () => {
        setView('grid');
    });
    
    listViewBtn.addEventListener('click', () => {
        setView('list');
    });
}

// Handle search
function handleSearch() {
    searchQuery = searchInput.value.trim();
    renderLinks();
}

// Set the current view
function setView(view) {
    currentView = view;
    
    // Update active state of view buttons
    gridViewBtn.classList.toggle('active', view === 'grid');
    listViewBtn.classList.toggle('active', view === 'list');
    
    // Re-render links
    renderLinks();
}

// Handle search
function handleSearch() {
    searchQuery = searchInput.value.trim();
    renderLinks();
}

// Set the current view
function setView(view) {
    currentView = view;
    
    // Update active state of view buttons
    gridViewBtn.classList.toggle('active', view === 'grid');
    listViewBtn.classList.toggle('active', view === 'list');
    
    // Re-render links
    renderLinks();
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);