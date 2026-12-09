const cars = [
    {
        id: 1,
        brand: "Chevrolet",
        model: "Malibu 2 Turbo",
        year: 2023,
        price: "$28,500",
        mileage: "18,000 km",
        fuel: "Benzin",
        transmission: "Avtomat",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80",
        description: "Holati ideal, kraskasi toza. Lyuk, charm salon, isitiladigan o'rindiqlar mavjud."
    },
    {
        id: 2,
        brand: "BYD",
        model: "Song Plus Champion",
        year: 2024,
        price: "$31,200",
        mileage: "0 km (Yangi)",
        fuel: "Gibrid / Elektr",
        transmission: "Avtomat",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80",
        description: "Eng so'nggi pozitsiya, 360 kamera, panaramali tom va tezkor quvvatlash funksiyasi."
    },
    {
        id: 3,
        brand: "Kia",
        model: "K5 GT-Line",
        year: 2023,
        price: "$33,000",
        mileage: "12,500 km",
        fuel: "Benzin",
        transmission: "Avtomat",
        image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800&q=80",
        description: "Sport dizayn, Bose audio tizimi, proyeksiya displeyi va barcha xavfsizlik tizimlari."
    },
    {
        id: 4,
        brand: "Chevrolet",
        model: "Lacetti Gentra",
        year: 2023,
        price: "$14,800",
        mileage: "25,000 km",
        fuel: "Benzin / Gaz",
        transmission: "Avtomat",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80",
        description: "3-pozitsiya, ABS, magnitofon, diska va yangi balonlar o'rnatilgan."
    },
    {
        id: 5,
        brand: "Hyundai",
        model: "Tucson",
        year: 2022,
        price: "$29,900",
        mileage: "34,000 km",
        fuel: "Benzin",
        transmission: "Avtomat",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=80",
        description: "Keng oilaviy krossover, 4WD to'liq tortish tizimi, juda tejamkor va yumshoq."
    },
    {
        id: 6,
        brand: "BYD",
        model: "Chazor",
        year: 2024,
        price: "$24,500",
        mileage: "0 km (Yangi)",
        fuel: "Gibrid",
        transmission: "Avtomat",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
        description: "100 km masofaga atigi 3.8 litr yonilg'i sarflaydi. Zamonaviy sensorli ekran."
    }
];

const carGrid = document.getElementById("carGrid");
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const modal = document.getElementById("carModal");
const modalBody = document.getElementById("modalBody");
const closeBtn = document.querySelector(".close-btn");

// Avtomobillarni ekranga chiqarish funksiyasi
function renderCars(carList) {
    carGrid.innerHTML = "";

    if (carList.length === 0) {
        carGrid.innerHTML = "<p>Afsuski, so'rovingiz bo'yicha avtomobil topilmadi.</p>";
        return;
    }

    carList.forEach(car => {
        const card = document.createElement("div");
        card.className = "car-card";
        card.innerHTML = `
            <img src="${car.image}" alt="${car.brand} ${car.model}">
            <div class="car-info">
                <span class="car-brand">${car.brand}</span>
                <h3 class="car-title">${car.model} (${car.year})</h3>
                <p class="car-specs">${car.mileage} • ${car.fuel} • ${car.transmission}</p>
                <div class="car-price">${car.price}</div>
                <button class="btn-details" onclick="openModal(${car.id})">Batafsil ko'rish</button>
            </div>
        `;
        carGrid.appendChild(card);
    });
}

// Qidiruv va filtrni birgalikda ishlatish
function filterCars() {
    const searchText = searchInput.value.toLowerCase();
    const selectedBrand = brandFilter.value;

    const filtered = cars.filter(car => {
        const matchesName = car.model.toLowerCase().includes(searchText) || 
                            car.brand.toLowerCase().includes(searchText);
        const matchesBrand = selectedBrand === "all" || car.brand === selectedBrand;
        return matchesName && matchesBrand;
    });

    renderCars(filtered);
}

// Modal oynani ochish
function openModal(id) {
    const car = cars.find(c => c.id === id);
    if (!car) return;

    modalBody.innerHTML = `
        <img src="${car.image}" alt="${car.model}">
        <h2>${car.brand} ${car.model} (${car.year})</h2>
        <p style="color: #10b981; font-size: 22px; font-weight: bold; margin: 10px 0;">${car.price}</p>
        <p><strong>Yurgan masofasi:</strong> ${car.mileage}</p>
        <p><strong>Yonilg'i turi:</strong> ${car.fuel}</p>
        <p><strong>Uzatmalar qutisi:</strong> ${car.transmission}</p>
        <p style="margin-top: 12px;">${car.description}</p>
    `;
    modal.style.display = "flex";
}

// Modal oynani yopish
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// Hodisalarni ulash
searchInput.addEventListener("input", filterCars);
brandFilter.addEventListener("change", filterCars);

// Sahifa yuklanganda barcha mashinalarni ko'rsatish
renderCars(cars);