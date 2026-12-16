
// YANGILIKLAR MA'LUMOTLARI
const newsData = [
    {
        id: 1,
        title: "O‘zbekistonda yangi texnologiyalar rivojlanmoqda",
        category: "O‘zbekiston",
        date: "16.12.2026",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800",
        description: "O‘zbekistonda zamonaviy texnologiyalar va raqamli xizmatlarni rivojlantirish bo‘yicha yangi loyihalar amalga oshirilmoqda. Bu esa yoshlar uchun yangi imkoniyatlar yaratadi."
    },
    {
        id: 2,
        title: "Dunyoda muhim xalqaro uchrashuv bo‘lib o‘tdi",
        category: "Dunyo",
        date: "15.12.2026",
        image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800",
        description: "Dunyo davlatlari vakillari xalqaro hamkorlik, iqtisodiyot va kelajakdagi rejalarni muhokama qilish uchun uchrashdi."
    },
    {
        id: 3,
        title: "Futbol olamidagi eng so‘nggi yangiliklar",
        category: "Sport",
        date: "14.12.2026",
        image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800",
        description: "Futbol muxlislari uchun qiziqarli uchrashuvlar va sport olamidagi yangiliklar. Jamoalar yangi musobaqalarga tayyorgarlik ko‘rmoqda."
    },
    {
        id: 4,
        title: "Sun'iy intellekt hayotimizni o‘zgartirmoqda",
        category: "Texnologiya",
        date: "13.12.2026",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
        description: "Sun'iy intellekt bugungi kunda ta'lim, tibbiyot va biznes sohalarida keng qo‘llanilmoqda. Yangi texnologiyalar insonlar ishini osonlashtirmoqda."
    },
    {
        id: 5,
        title: "Jahon iqtisodiyotida yangi o‘zgarishlar",
        category: "Biznes",
        date: "12.12.2026",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
        description: "Jahon bozorida yangi iqtisodiy imkoniyatlar va biznes loyihalari paydo bo‘lmoqda. Mutaxassislar kelajakdagi rivojlanishni tahlil qilmoqda."
    },
    {
        id: 6,
        title: "Toshkentda yangi zamonaviy loyiha",
        category: "O‘zbekiston",
        date: "11.12.2026",
        image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800",
        description: "Poytaxtimizda shahar infratuzilmasini rivojlantirish va aholiga qulay sharoit yaratishga qaratilgan loyihalar davom etmoqda."
    },
    {
        id: 7,
        title: "Yangi smartfonlar texnologiyasi taqdim etildi",
        category: "Texnologiya",
        date: "10.12.2026",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
        description: "Yangi avlod smartfonlari yanada kuchli protsessorlar, yaxshi kameralar va zamonaviy imkoniyatlar bilan taqdim etilmoqda."
    },
    {
        id: 8,
        title: "Xalqaro sport musobaqasiga tayyorgarlik",
        category: "Sport",
        date: "09.12.2026",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800",
        description: "Sportchilar xalqaro musobaqalarga jiddiy tayyorgarlik ko‘rmoqda. Mashg‘ulotlar va yangi rejalar davom etmoqda."
    },
    {
        id: 9,
        title: "Dunyoda yangi biznes imkoniyatlari",
        category: "Biznes",
        date: "08.12.2026",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
        description: "Yangi biznes yo‘nalishlari va innovatsion g‘oyalar tadbirkorlar uchun qo‘shimcha imkoniyatlar yaratmoqda."
    }
];

// HTML ELEMENTLAR
const newsGrid = document.getElementById("newsGrid");
const categoryList = document.getElementById("categoryList");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const newsCount = document.getElementById("newsCount");
const noResults = document.getElementById("noResults");

// MODAL ELEMENTLAR
const modal = document.getElementById("newsModal");
const closeModal = document.getElementById("closeModal");

let selectedCategory = "Barchasi";
let searchText = "";

// YANGILIKLARNI EKRANGA CHIQARISH
function displayNews(data) {

    newsGrid.innerHTML = "";

    newsCount.textContent = `${data.length} ta yangilik`;

    noResults.style.display =
        data.length === 0 ? "block" : "none";

    data.forEach(news => {

        const card = document.createElement("article");

        card.className = "news-card";

        card.innerHTML = `
            <img src="${news.image}" alt="${news.title}"
                 onerror="this.src='https://placehold.co/800x450?text=NEWS+UZ'">

            <div class="news-info">

                <span class="news-category">
                    ${news.category}
                </span>

                <h3>${news.title}</h3>

                <p>
                    ${news.description.slice(0, 100)}...
                </p>

                <div class="news-footer">
                    <span>${news.date}</span>
                    <span class="read-more">Batafsil →</span>
                </div>

            </div>
        `;

        card.addEventListener("click", () => {
            openNews(news.id);
        });

        newsGrid.appendChild(card);
    });
}

// KATEGORIYA VA QIDIRUV BO'YICHA FILTRLASH
function filterNews() {

    const filtered = newsData.filter(news => {

        const categoryMatch =
            selectedCategory === "Barchasi" ||
            news.category === selectedCategory;

        const searchMatch =
            news.title.toLowerCase().includes(searchText) ||
            news.description.toLowerCase().includes(searchText) ||
            news.category.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;
    });

    displayNews(filtered);
}

// KATEGORIYANI TANLASH
categoryList.addEventListener("click", (event) => {

    const button = event.target.closest(".category");

    if (!button) return;

    document.querySelectorAll(".category").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    filterNews();
});

// QIDIRUV FUNKSIYASI
searchInput.addEventListener("input", () => {

    searchText = searchInput.value.toLowerCase().trim();

    filterNews();
});

// QIDIRUV TUGMASI
searchBtn.addEventListener("click", () => {

    searchText = searchInput.value.toLowerCase().trim();

    filterNews();

    document.getElementById("news").scrollIntoView({
        behavior: "smooth"
    });
});

// YANGILIKNI BATAFSIL OCHISH
function openNews(id) {

    const news = newsData.find(item => item.id === id);

    if (!news) return;

    document.getElementById("modalImage").src = news.image;

    document.getElementById("modalTitle").textContent =
        news.title;

    document.getElementById("modalCategory").textContent =
        news.category;

    document.getElementById("modalDate").textContent =
        news.date;

    document.getElementById("modalDescription").textContent =
        news.description;

    modal.classList.add("show");

    document.body.style.overflow = "hidden";
}

// MODALNI YOPISH
function hideModal() {

    modal.classList.remove("show");

    document.body.style.overflow = "";
}

closeModal.addEventListener("click", hideModal);

// MODAL TASHQARISIGA BOSILGANDA YOPISH
modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        hideModal();
    }
});

// ESC TUGMASI BILAN YOPISH
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        hideModal();
    }
});

// SAYT ISHGA TUSHISHI
displayNews(newsData);

console.log("NEWS UZ sayti muvaffaqiyatli ishga tushdi!");
