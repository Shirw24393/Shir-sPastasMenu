const IMAGE_PATH = './images/';

// מילוני המיפוי הדו-ממדיים עבור נכסי התמונות המשולבות
const dishImages = {
    'פנה': { 'פסטו': 'Penne_Pesto_Sauce.png', 'שמנת': 'Penne_Cream_Sauce.png', 'פטריות': 'Penne_Mushroom_Sauce.png', 'עגבניות': 'Penne_Tomato_Sauce.png', 'רוזה': 'Penne_Rosa_Sauce.png', 'ללא רוטב': 'Penne_Plain.png' },
    'פוזילי': { 'פסטו': 'Fusilli_Pesto_Sauce.png', 'שמנת': 'Fusilli_Cream_Sauce.png', 'פטריות': 'Fusilli_Mushroom_Sauce.png', 'עגבניות': 'Fusilli_Tomato_Sauce.png', 'רוזה': 'Fusilli_Rosa_Sauce.png', 'ללא רוטב': 'Fusilli_Plain.png' },
    'ספגטי': { 'פסטו': 'Spaghetti_Pesto_Sauce.png', 'שמנת': 'Spaghetti_Cream_Sauce.png', 'פטריות': 'Spaghetti_Mushroom_Sauce.png', 'עגבניות': 'Spaghetti_Tomato_Sauce.png', 'רוזה': 'Spaghetti_Rosa_Sauce.png', 'ללא רוטב': 'Spaghetti_Plain.png' },
    'פרפלה': { 'פסטו': 'Farfalle_Pesto_Sauce.png', 'שמנת': 'Farfalle_Cream_Sauce.png', 'פטריות': 'Farfalle_Mushroom_Sauce.png', 'עגבניות': 'Farfalle_Tomato_Sauce.png', 'רוזה': 'Farfalle_Rosa_Sauce.png', 'ללא רוטב': 'Farfalle_Plain.png' }
};

// הוספתי חזרה את נכסי התמונות של התוספות והשתייה בשמות באנגלית (בלי רווחים) שיתאימו לשרת
const imageAssets = {
    toppings: { 'לחם שום': 'Garlic_Bread.png', 'גבינת פרמזן': 'Parmesan.png', 'ציפס': 'Chips.png', 'טבעות בצל': 'Onion_Rings.png', 'סלט ירקות': 'Veg_Salad.png', 'סלט יווני': 'Greek_Salad.png' },
    drinks: { 'מיץ תפוזים': 'Orange_Juice.png', 'תה קר': 'Ice_Tea.png', 'קולה': 'Cola.png', 'פאנטה': 'Fanta.png', 'תה חם': 'Hot_Tea.png', 'אספרסו': 'Espresso.png', 'מים': 'Water.png', 'מיץ תפוחים קר': 'Apple_Juice.png' }
};

// הפניות לאלמנטים קבועים מה-DOM
const mainDishImg = document.getElementById('main-dish-img');
const emptyPlaceholder = document.getElementById('empty-plate-placeholder');
const nameInput = document.getElementById('customer-name');
const submitBtn = document.getElementById('submit-btn');
const displayNameSpan = document.getElementById('display-name');
const sauceInputs = document.querySelectorAll('input[name="sauce"]');
const pastaInputs = document.querySelectorAll('input[name="pasta-shape"]');
const modal = document.getElementById('summary-modal');

// חסימה התחלתית של בחירת רוטב
sauceInputs.forEach(function(input) {
    input.disabled = true;
});

// פונקציה לייצור דינמי של תמונות התוספות והשתייה ב-HTML
function createFadedImages(containerId, assetsDict, typePrefix) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    Object.keys(assetsDict).forEach(itemName => {
        const img = document.createElement('img');
        img.src = IMAGE_PATH + assetsDict[itemName];
        // יצירת ID תקין ללא רווחים בעברית
        img.id = `img-${typePrefix}-${itemName.replace(/\s+/g, '-')}`;
        img.className = 'faded-img'; 
        img.alt = itemName;
        container.appendChild(img);
    });
}

// קריאה ליצירת התמונות בצדדים
createFadedImages('toppings-container', imageAssets.toppings, 'top');
createFadedImages('drinks-container', imageAssets.drinks, 'drink');

function checkFormValidity() {
    const hasName = nameInput.value.trim() !== '';
    const hasPastaRadio = document.querySelector('input[name="pasta-shape"]:checked') !== null;
    submitBtn.disabled = !(hasName && hasPastaRadio);
}

nameInput.addEventListener('input', function(e) {
    displayNameSpan.textContent = e.target.value || '...';
    checkFormValidity();
});

function updateAvailableSauces() {
    const selectedPasta = document.querySelector('input[name="pasta-shape"]:checked');
    if (!selectedPasta) return;

    const availableSauces = Object.keys(dishImages[selectedPasta.value] || {});
    let checkedSauceStillValid = false;

    sauceInputs.forEach(function(input) {
        const isAvailable = availableSauces.includes(input.value);
        input.disabled = !isAvailable;
        if (input.checked && isAvailable) checkedSauceStillValid = true;
        else if (input.checked) input.checked = false;
    });

    if (!checkedSauceStillValid) {
        const noSauceOption = document.querySelector('input[name="sauce"][value="ללא רוטב"]');
        if (noSauceOption) noSauceOption.checked = true;
    }
}

function updateMainDishImage() {
    const selectedPasta = document.querySelector('input[name="pasta-shape"]:checked');
    const selectedSauce = document.querySelector('input[name="sauce"]:checked');
    if (!selectedPasta) return;

    const pasta = selectedPasta.value;
    const sauce = selectedSauce ? selectedSauce.value : 'ללא רוטב';
    const matchingImage = dishImages[pasta] && dishImages[pasta][sauce];

    if (matchingImage) {
        mainDishImg.src = IMAGE_PATH + matchingImage;
        mainDishImg.style.display = 'block';
        emptyPlaceholder.style.display = 'none';
    } else {
        mainDishImg.style.display = 'none';
        emptyPlaceholder.style.display = 'block';
    }
}

pastaInputs.forEach(function(radio) {
    radio.addEventListener('change', function() {
        updateAvailableSauces();
        updateMainDishImage();
        checkFormValidity();
    });
});

sauceInputs.forEach(function(radio) {
    radio.addEventListener('change', updateMainDishImage);
});

// האזנה לשינויים בתוספות ושתייה - מבוסס על ה-ID התקין
function handleSideItems(inputSelector, prefix) {
    document.querySelectorAll(inputSelector).forEach(function(cb) {
        cb.addEventListener('change', function(e) {
            const safeIdName = e.target.value.replace(/\s+/g, '-');
            const imgElement = document.getElementById(`img-${prefix}-${safeIdName}`);
            if (imgElement) {
                imgElement.classList.toggle('active-img', e.target.checked);
            }
        });
    });
}
handleSideItems('input[name="topping"]', 'top');
handleSideItems('input[name="drink"]', 'drink');

submitBtn.addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('summary-name').textContent = nameInput.value;
    document.getElementById('summary-pasta').textContent = document.querySelector('input[name="pasta-shape"]:checked')?.value;
    document.getElementById('summary-sauce').textContent = document.querySelector('input[name="sauce"]:checked')?.value || 'ללא רוטב';

    document.getElementById('summary-toppings').textContent = Array.from(document.querySelectorAll('input[name="topping"]:checked')).map(function(cb) { return cb.value; }).join(', ') || 'ללא תוספות';
    document.getElementById('summary-drinks').textContent = Array.from(document.querySelectorAll('input[name="drink"]:checked')).map(function(cb) { return cb.value; }).join(', ') || 'ללא שתייה';
    document.getElementById('summary-notes').textContent = document.getElementById('customer-notes').value || 'אין הערות';

    modal.style.display = 'block';
});

document.getElementById('close-modal-btn').addEventListener('click', function() {
    modal.style.display = 'none';
    cleanTexts();
});

function cleanTexts() {
    nameInput.value = '';
    document.getElementById('customer-notes').value = '';
    displayNameSpan.textContent = '...';

    document.querySelectorAll('input[type="radio"]').forEach(function(radio) {
        radio.checked = false;
    });
    sauceInputs.forEach(function(input) {
        input.disabled = true;
    });

    document.querySelectorAll('input[type="checkbox"]').forEach(function(cb) {
        cb.checked = false;
    });
    
    // החזרת כל תמונות הגלריה והסרת העיצוב הפעיל
    document.querySelectorAll('.faded-img').forEach(function(img) {
        img.classList.remove('active-img');
    });

    mainDishImg.style.display = 'none';
    mainDishImg.src = '';
    emptyPlaceholder.style.display = 'block';

    checkFormValidity();
}
