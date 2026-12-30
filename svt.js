function showPage(pageId) {

    // Mengambil semua halaman
    const pages = document.querySelectorAll(".page");

    // Menyembunyikan semua halaman
    pages.forEach(function(page) {
        page.classList.add("hidden");
    });

    // Mengambil halaman yang dipilih
    const selectedPage = document.getElementById(pageId);

    // Menampilkan halaman yang dipilih
    selectedPage.classList.remove("hidden");
    playPageMusic(pageId);

    console.log("Database foto:", photoDatabase);
    console.log("Jumlah foto Common:", photoDatabase.common.length);
    console.log("Jumlah foto Rare:", photoDatabase.rare.length);
    console.log("Jumlah foto Special:", photoDatabase.special.length);
    console.log("Jumlah dekorasi:", photoDatabase.decorations.length);
}


// MY COLLECTION

const collectionContainer = document.getElementById("cardContainer");
const rarityFilter = document.getElementById("filterRarity");

// Menggabungkan foto dari tiga kategori
const allCollectionPhotos = [
    ...photoDatabase.common.map(path => ({
        path: path,
        rarity: "common"
    })),

    ...photoDatabase.rare.map(path => ({
        path: path,
        rarity: "rare"
    })),

    ...photoDatabase.special.map(path => ({
        path: path,
        rarity: "special"
    }))
];

let filteredCollection = [...allCollectionPhotos];
let displayedCount = 0;

const photosPerPage = 60;

// Tombol untuk menampilkan foto berikutnya
const loadMoreButton = document.createElement("button");
loadMoreButton.textContent = "Muat Lebih Banyak ♡";
loadMoreButton.id = "loadMoreButton";

collectionContainer.after(loadMoreButton);

// Fungsi menampilkan photocard
function displayCollection() {

    const nextPhotos = filteredCollection.slice(
        displayedCount,
        displayedCount + photosPerPage
    );

    nextPhotos.forEach(photo => {

        const card = document.createElement("div");
        card.className = "photocard";

        const image = document.createElement("img");
        image.src = photo.path;
        image.alt = "SEVENTEEN Photocard";
        image.loading = "lazy";

        const label = document.createElement("p");
        label.textContent = photo.rarity;

        card.appendChild(image);
        card.appendChild(label);

        collectionContainer.appendChild(card);
    });

    displayedCount += nextPhotos.length;

    // Sembunyikan tombol jika semua foto sudah ditampilkan
    loadMoreButton.style.display =
        displayedCount < filteredCollection.length
        ? "block"
        : "none";
}

// Filter kategori foto
rarityFilter.addEventListener("change", function() {

    const selectedRarity = rarityFilter.value;

    if (selectedRarity === "all") {
        filteredCollection = [...allCollectionPhotos];
    } else {
        filteredCollection = allCollectionPhotos.filter(
            photo => photo.rarity === selectedRarity
        );
    }

    collectionContainer.innerHTML = "";
    displayedCount = 0;

    displayCollection();
});

// Tombol muat lebih banyak
loadMoreButton.addEventListener("click", function() {
    displayCollection();
});

// Tampilkan foto pertama kali
displayCollection();


// =========================
// VIRTUAL PHOTOCARD GACHA
// =========================

// Kesempatan awal setiap sesi
let remainingGachaChances = 1;

// Menghubungkan elemen HTML
const gachaButton = document.getElementById("gachaButton");
const gachaChancesDisplay = document.getElementById("gachaChances");
const gachaPlaceholder = document.getElementById("gachaPlaceholder");
const gachaResult = document.getElementById("gachaResult");
const gachaPhoto = document.getElementById("gachaPhoto");
const gachaRarity = document.getElementById("gachaRarity");
const gachaMember = document.getElementById("gachaMember");
const gachaMessage = document.getElementById("gachaMessage");

// Peluang mendapatkan setiap rarity
function getRandomRarity() {
    const random = Math.random() * 100;

    if (random < 70) {
        return "common";
    } else if (random < 95) {
        return "rare";
    } else {
        return "special";
    }
}

// Memperbarui jumlah kesempatan
function updateGachaChances() {
    gachaChancesDisplay.textContent = remainingGachaChances;

    gachaButton.disabled = remainingGachaChances <= 0;
}

// Fungsi melakukan gacha
function pullGacha() {

    if (remainingGachaChances <= 0) {
        gachaMessage.textContent =
            "Kesempatanmu habis! Mainkan Quiz untuk mendapat tambahan.";
        return;
    }

    // Mengurangi kesempatan
    remainingGachaChances--;
    totalGachaPulled++;

    document.getElementById("gachaStats").textContent = totalGachaPulled;
    updateGachaChances();

    // Menentukan rarity secara acak
    const selectedRarity = getRandomRarity();

    // Mengambil daftar foto sesuai rarity
    const selectedPhotos = photoDatabase[selectedRarity];

    // Memilih satu foto secara acak
    const randomIndex = Math.floor(
        Math.random() * selectedPhotos.length
    );

    const selectedPhoto = selectedPhotos[randomIndex];

    // Menampilkan hasil
    gachaPlaceholder.classList.add("hidden");
    gachaResult.classList.remove("hidden");

    gachaPhoto.src = selectedPhoto;
    gachaPhoto.alt = "SEVENTEEN " + selectedRarity + " Photocard";

    gachaRarity.textContent =
        "♡ " + selectedRarity + " ♡";

    gachaMember.textContent =
        "A surprise photocard for you!";

    gachaMessage.textContent =
        "Congratulations! You got a " + selectedRarity + " card!";

}

// Menghubungkan tombol dengan fungsi gacha
gachaButton.addEventListener("click", pullGacha);

// Kesempatan tambahan dari SEVENTEEN Quiz
function addGachaChance() {
    remainingGachaChances++;
    updateGachaChances();

    gachaMessage.textContent =
        "Yeay! You got 1 extra Gacha chance! ♡";
}

// Tampilan awal
updateGachaChances();


// =========================
// SEVENTEEN QUIZ
// =========================

const quizQuestions = [
    {
        question: "Kapan SEVENTEEN resmi debut?",
        answers: ["2013", "2014", "2015", "2016"],
        correct: "2015"
    },
    {
        question: "Berapa jumlah member SEVENTEEN?",
        answers: ["11", "12", "13", "14"],
        correct: "13"
    },
    {
        question: "SEVENTEEN memiliki berapa unit utama?",
        answers: ["2", "3", "4", "5"],
        correct: "3"
    },
    {
        question: "Siapa leader dari Performance Unit?",
        answers: ["Woozi", "Hoshi", "S.Coups", "Mingyu"],
        correct: "Hoshi"
    },
    {
        question: "Siapa leader dari Vocal Unit?",
        answers: ["Joshua", "DK", "Woozi", "Jeonghan"],
        correct: "Woozi"
    },
    {
        question: "Siapa leader dari Hip-Hop Unit?",
        answers: ["Wonwoo", "Vernon", "Mingyu", "S.Coups"],
        correct: "S.Coups"
    },
    {
        question: "Apa nama fandom resmi SEVENTEEN?",
        answers: ["MOA", "CARAT", "ENGENE", "STAY"],
        correct: "CARAT"
    },
    {
        question: "Apa judul mini album debut SEVENTEEN?",
        answers: ["Boys Be", "Love & Letter", "17 Carat", "Al1"],
        correct: "17 Carat"
    },
    {
        question: "SEVENTEEN debut di bawah agensi apa?",
        answers: ["JYP", "SM", "YG", "Pledis Entertainment"],
        correct: "Pledis Entertainment"
    },
    {
        question: "Apa makna angka 17 pada nama SEVENTEEN?",
        answers: [
            "17 member",
            "13 member + 3 unit + 1 team",
            "17 album",
            "17 tahun"
        ],
        correct: "13 member + 3 unit + 1 team"
    }
];

// Menghubungkan elemen HTML
const questionNumber = document.getElementById("questionNumber");
const quizScoreDisplay = document.getElementById("quizScore");
const questionText = document.getElementById("questionText");
const answerButtons = document.getElementById("answerButtons");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestionButton = document.getElementById("nextQuestionButton");

const quizResult = document.getElementById("quizResult");
const finalScore = document.getElementById("finalScore");
const finalMessage = document.getElementById("finalMessage");
const restartQuizButton = document.getElementById("restartQuizButton");

// Variabel permainan
let currentQuestion = 0;
let quizScore = 0;
let quizStarted = false;

// Pertanyaan yang hadiahnya sudah pernah diberikan
const rewardedQuestions = new Set();

// Memulai Quiz
function startQuiz() {
    currentQuestion = 0;
    quizScore = 0;
    quizStarted = true;

    quizResult.classList.add("hidden");
    nextQuestionButton.classList.remove("hidden");

    nextQuestionButton.textContent = "NEXT QUESTION ♡";

    quizScoreDisplay.textContent = quizScore;

    showQuestion();
}

// Menampilkan pertanyaan
function showQuestion() {
    const current = quizQuestions[currentQuestion];

    questionNumber.textContent = currentQuestion + 1;
    questionText.textContent = current.question;

    answerButtons.innerHTML = "";
    quizFeedback.textContent = "";

    nextQuestionButton.disabled = true;
    nextQuestionButton.textContent =
        currentQuestion === quizQuestions.length - 1
        ? "SEE MY RESULT ♡"
        : "NEXT QUESTION ♡";

    // Membuat tombol pilihan jawaban
    current.answers.forEach(answer => {
        const button = document.createElement("button");

        button.textContent = answer;

        button.addEventListener("click", function() {
            checkAnswer(answer, button);
        });

        answerButtons.appendChild(button);
    });
}

// Memeriksa jawaban
function checkAnswer(selectedAnswer, selectedButton) {
    const current = quizQuestions[currentQuestion];

    const buttons = answerButtons.querySelectorAll("button");

    // Mencegah memilih jawaban lebih dari sekali
    buttons.forEach(button => {
        button.disabled = true;

        if (button.textContent === current.correct) {
            button.classList.add("correct");
        }
    });

    if (selectedAnswer === current.correct) {
        quizScore++;

        quizScoreDisplay.textContent = quizScore;

        // Hadiah hanya sekali untuk setiap nomor
        if (!rewardedQuestions.has(currentQuestion)) {
            rewardedQuestions.add(currentQuestion);

            addGachaChance();

            quizFeedback.textContent =
                "CORRECT! Yeay! +1 Gacha Chance ♡";
        } else {
            quizFeedback.textContent =
                "CORRECT! You already received this question's reward!";
        }

    } else {
        selectedButton.classList.add("wrong");

        quizFeedback.textContent =
            "Oops! The correct answer is " + current.correct;
    }

    nextQuestionButton.disabled = false;
}

// Lanjut ke pertanyaan berikutnya
function nextQuestion() {
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        finishQuiz();
    }
}

// Menampilkan hasil akhir
function finishQuiz() {
    quizStarted = false;

    questionText.textContent = "Quiz Completed!";
    answerButtons.innerHTML = "";
    quizFeedback.textContent = "";

    nextQuestionButton.classList.add("hidden");
    quizResult.classList.remove("hidden");

    finalScore.textContent = quizScore;

    if (quizScore === 10) {
        finalMessage.textContent =
            "PERFECT! You're a true CARAT! 💎";
    } else if (quizScore >= 7) {
        finalMessage.textContent =
            "Amazing! You know SEVENTEEN so well! ♡";
    } else if (quizScore >= 4) {
        finalMessage.textContent =
            "Good job! Keep learning about SEVENTEEN!";
    } else {
        finalMessage.textContent =
            "Keep going! Let's learn more about SEVENTEEN!";
    }
}

// Tombol Quiz
nextQuestionButton.addEventListener("click", function() {
    if (!quizStarted) {
        startQuiz();
    } else {
        nextQuestion();
    }
});

// Mengulang Quiz
restartQuizButton.addEventListener("click", startQuiz);

// ===============================
// WISHLIST
// ===============================

const wishlistItems = [];

const wishlistNameInput = document.getElementById("wishlistName");
const wishlistMemberInput = document.getElementById("wishlistMember");
const addWishlistButton = document.getElementById("addWishlistButton");
const wishlistContainer = document.getElementById("wishlistContainer");

function renderWishlist() {
    wishlistContainer.innerHTML = "";

    wishlistItems.forEach(function(item, index) {
        const row = document.createElement("div");
        row.className = "wishlist-item";

        const info = document.createElement("div");

        const title = document.createElement("p");
        title.textContent = item.name;

        const member = document.createElement("p");
        member.textContent = item.member;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Hapus";
        deleteButton.className = "delete-wishlist";

        deleteButton.addEventListener("click", function() {
            wishlistItems.splice(index, 1);
            renderWishlist();
        });

        info.append(title, member);
        row.append(info, deleteButton);
        wishlistContainer.append(row);
    });
}

addWishlistButton.addEventListener("click", function() {
    const name = wishlistNameInput.value.trim();
    const member = wishlistMemberInput.value;

    if (name === "" || member === "") {
        alert("Isi nama photocard dan pilih member dulu ya!");
        return;
    }

    wishlistItems.push({
        name: name,
        member: member
    });

    renderWishlist();

    wishlistNameInput.value = "";
    wishlistMemberInput.value = "";
});

// ===============================
// COLLECTION STATS
// ===============================

document.getElementById("commonStats").textContent =
    photoDatabase.common.length;

document.getElementById("rareStats").textContent =
    photoDatabase.rare.length;

document.getElementById("specialStats").textContent =
    photoDatabase.special.length;

// Menghitung jumlah Gacha yang sudah ditarik
let totalGachaPulled = 0;
document.getElementById("gachaStats").textContent = totalGachaPulled;

// ===============================
// BACKGROUND MUSIC
// ===============================

const backgroundMusic = document.getElementById("backgroundMusic");

const pageMusic = {
    home: "lagu/home/SEVENTEEN - Campfire.mp3",
    collection: "lagu/koleksi/SEVENTEEN - Holiday.mp3",
    gacha: "lagu/gacha/SEVENTEEN - Thinkin' about you.mp3",
    quiz: "lagu/quiz/SEVENTEEN - Our dawn is hotter than day.mp3",
    wishlist: "lagu/wishlist/Seventeen - My My.mp3"
};

function playPageMusic(pageId) {
    const musicFile = pageMusic[pageId];

    if (!musicFile) return;

    const newMusicUrl = new URL(musicFile, document.baseURI).href;

    if (backgroundMusic.src !== newMusicUrl) {
        backgroundMusic.pause();
        backgroundMusic.src = musicFile;
        backgroundMusic.load();
    }

    backgroundMusic.loop = true;

    backgroundMusic.play().catch(function(error) {
        console.log("Musik menunggu interaksi pengguna:", error);
    });
}



// HOME DECORATION
function showHomeDecorations() {
    const decorationContainer = document.getElementById("homeDecoration");

    if (!decorationContainer || !photoDatabase.decorations.length) {
        return;
    }

    decorationContainer.innerHTML = "";

    // Acak urutan foto dekorasi
    const shuffledDecorations = [...photoDatabase.decorations]
        .sort(() => Math.random() - 0.5);

    // Ambil 6 foto dekorasi
    const selectedDecorations = shuffledDecorations.slice(0, 6);

    selectedDecorations.forEach(function(photo, index) {
        const image = document.createElement("img");

        image.src = photo;
        image.alt = "Scrapbook Decoration";
        image.className = "decoration-photo decoration-photo-" + (index + 1);

        decorationContainer.appendChild(image);
    });
}

// Tampilkan dekorasi saat website dibuka
showHomeDecorations();
