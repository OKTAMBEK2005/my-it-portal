const languages = [
    {
        name: "Python",
        category: "Data",
        img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800",
        short: "AI va ilmiy hisob-kitoblar qiroli.",
        full: "Python - soddaligi va o'qilishi osonligi bilan ajralib turadi. Sun'iy intellekt, Data Science va back-end (Django) sohalarida yetakchi.",
        code: "import tensorflow as tf\n\nmodel = tf.keras.Sequential([\n    tf.keras.layers.Dense(64, activation='relu'),\n    tf.keras.layers.Dense(10)\n])",
        salary: "$5,500+",
        demand: "Extremal",
        difficulty: 30,
        pros: ["Oson sintaksis", "Katta kutubxonalar", "AI/ML lideri", "Keng hamjamiyat"],
        tags: ["AI", "Django", "PyTorch"]
    },
    {
        name: "Rust",
        category: "System",
        img: "https://images.unsplash.com/photo-1620000617482-821324eb9a14?w=800",
        short: "Xavfsizlik va maksimal tezlik.",
        full: "Rust - xotira bilan ishlashda xavfsizlikni (Memory Safety) ta'minlaydi. C++ ning zamonaviy va xavfsiz raqobatchisi.",
        code: "fn main() {\n    let message = \"Salom Rust!\";\n    println!(\"{}\", message);\n}",
        salary: "$7,000+",
        demand: "Juda Yuqori",
        difficulty: 85,
        pros: ["Xotira xavfsizligi", "C++ tezligida", "Nol xarajatli abstraktsiya", "Modern paket menejeri"],
        tags: ["Systems", "WebAssembly", "Blockchain"]
    },
    {
        name: "JavaScript",
        category: "Web",
        img: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800",
        short: "Veb olamining yuragi.",
        full: "JavaScript bo'lmasdan zamonaviy internetni tasavvur qilib bo'lmaydi. Frontenddan tortib Mobile va Backendgacha (Node.js) hamma joyda bor.",
        code: "const fetchData = async () => {\n  const res = await fetch('api/data');\n  const json = await res.json();\n  console.log(json);\n};",
        salary: "$4,500+",
        demand: "Global",
        difficulty: 40,
        pros: ["Har qanday brauzerda ishlaydi", "Node.js ekotizimi", "Reactive UI (React)", "Katta ish bozori"],
        tags: ["React", "Node.js", "Veb"]
    },
    {
        name: "Go (Golang)",
        category: "Backend",
        img: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800",
        short: "Bulutli texnologiyalar tili.",
        full: "Google tomonidan yaratilgan. Microservices va parallel hisoblashlar (Concurrency) uchun dunyodagi eng yaxshi tanlov.",
        code: "func main() {\n    c := make(chan int)\n    go func() { c <- 42 }()\n    fmt.Println(<-c)\n}",
        salary: "$6,800+",
        demand: "O'sib boruvchi",
        difficulty: 50,
        pros: ["Goroutines (Parallellik)", "Tez kompilyatsiya", "Sodda arxitektura", "Docker/K8s asosi"],
        tags: ["Cloud", "Microservices", "Docker"]
    },
    {
        name: "Swift",
        category: "Mobile",
        img: "https://images.unsplash.com/photo-1550063873-ab792950096b?w=800",
        short: "Apple ekotizimi asosi.",
        full: "iOS, macOS va iPadOS ilovalarini yaratish uchun Apple tomonidan ishlab chiqilgan zamonaviy va xavfsiz til.",
        code: "struct User {\n    var name: String\n    var level: Int\n}\nlet dev = User(name: \"Sarvinoz\", level: 10)",
        salary: "$5,200+",
        demand: "Barqaror",
        difficulty: 45,
        pros: ["Apple qurilmalarida tez", "Xavfsiz sintaksis", "SwiftUI vizualizatsiya", "Yuqori daromad"],
        tags: ["iOS", "Apple", "SwiftUI"]
    },
    {
        name: "Java",
        category: "Backend",
        img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800",
        short: "Korporativ tizimlar ustuni.",
        full: "Java - dunyodagi eng katta korporatsiyalar (Banklar, Sug'urta) tanlovi. 'Bir marta yoz, hamma joyda ishlat' (WORA).",
        code: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java is Eternal\");\n    }\n}",
        salary: "$5,000+",
        demand: "Yuqori",
        difficulty: 65,
        pros: ["Gigant ekotizim", "Spring Framework", "Android asosi", "Kuchli xavfsizlik"],
        tags: ["Spring", "Enterprise", "Android"]
    }
];

function renderLangs(data) {
    const container = document.getElementById('language-container');
    container.innerHTML = data.length > 0 ? data.map((lang) => `
        <div class="col-md-6 col-lg-4 animate-in">
            <div class="card h-100 shadow-sm" onclick="showDetails('${lang.name}')">
                <img src="${lang.img}" class="card-img-top" alt="${lang.name}">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                        <span class="badge bg-primary-soft text-primary rounded-pill px-3">${lang.category}</span>
                        <div class="text-warning small"><i class="fas fa-chart-line"></i> #${languages.indexOf(lang)+1} Rank</div>
                    </div>
                    <h3 class="fw-bold mb-2">${lang.name}</h3>
                    <p class="text-secondary small mb-4">${lang.short}</p>
                    <div class="border-top pt-3 d-flex justify-content-between text-light-50 small align-items-center">
                        <span><i class="fas fa-signal me-1"></i> ${lang.demand}</span>
                        <span class="text-primary fw-bold btn-hover-effect">Batafsil <i class="fas fa-arrow-right ms-1"></i></span>
                    </div>
                </div>
            </div>
        </div>
    `).join('') : '<div class="text-center w-100 text-secondary py-5">Ma\'lumot topilmadi...</div>';
}

function showDetails(name) {
    const l = languages.find(item => item.name === name);
    document.getElementById('modalTitle').innerText = l.name;
    document.getElementById('modalImg').src = l.img;
    document.getElementById('modalDesc').innerText = l.full;
    document.getElementById('salaryStat').innerText = l.salary;
    document.getElementById('demandStat').innerText = l.demand;
    
    // Difficulty bar
    const bar = document.getElementById('difficultyBar');
    bar.style.width = l.difficulty + '%';
    bar.className = `progress-bar ${l.difficulty > 70 ? 'bg-danger' : l.difficulty > 40 ? 'bg-warning' : 'bg-success'}`;

    // Pros list
    document.getElementById('prosList').innerHTML = l.pros.map(p => 
        `<li class="mb-2"><i class="fas fa-check text-success me-2"></i>${p}</li>`
    ).join('');

    // Code
    const codeBox = document.getElementById('modalCode');
    codeBox.innerText = l.code;
    Prism.highlightElement(codeBox);

    // Badges
    document.getElementById('modalBadges').innerHTML = l.tags.map(t => 
        `<span class="badge bg-dark border border-secondary px-3 py-2 text-primary">#${t}</span>`
    ).join('');

    new bootstrap.Modal(document.getElementById('langModal')).show();
}

function filterLangs(cat, btn) {
    document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filtered = cat === 'all' ? languages : languages.filter(l => l.category === cat);
    renderLangs(filtered);
}

document.getElementById('searchInput').oninput = (e) => {
    const val = e.target.value.toLowerCase();
    const filtered = languages.filter(l => 
        l.name.toLowerCase().includes(val) || 
        l.tags.some(t => t.toLowerCase().includes(val)) ||
        l.category.toLowerCase().includes(val)
    );
    renderLangs(filtered);
};

window.onload = () => renderLangs(languages);

function copyToClipboard() {
    const code = document.getElementById('modalCode').innerText;
    navigator.clipboard.writeText(code).then(() => {
        const btn = document.querySelector('[onclick="copyToClipboard()"]');
        btn.innerHTML = '<i class="fas fa-check"></i> Nusxalandi';
        setTimeout(() => btn.innerHTML = '<i class="far fa-copy"></i> Nusxa', 2000);
    });
}