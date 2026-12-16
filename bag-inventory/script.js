// רשימת 7 החפצים בתרמיל לפי מסמך האמת
let backpackItems = [
  { name: "תפוח אדמה", icon: "🥔", desc: "מיועד לצלייה בתוך גחלי המדורה.", target: "campfire" },
  { name: "צלחת", icon: "🍽️", desc: "מונחת על שולחן הפיקניק להגשה.", target: "table" },
  { name: "מזלג", icon: "🍴", desc: "מונח על שולחן הפיקניק לאכילה.", target: "table" },
  { name: "סטייק", icon: "🥩", desc: "מיועד לצלייה על הברבקיו / המדורה.", target: "campfire" },
  { name: "מרשמלו", icon: "🍢", desc: "מיועד לצלייה מתוקה מעל המדורה.", target: "campfire" },
  { name: "שתייה", icon: "🥤", desc: "מונחת על שולחן הפיקניק.", target: "table" },
  { name: "כוס", icon: "🥛", desc: "מונחת על שולחן הפיקניק ליד השתייה.", target: "table" }
];

// משתנה שסופר כמה חפצים כבר נאספו
let collectedCount = 0;

// פונקציה ראשית שמופעלת בכל לחיצה על התרמיל
function pullItemFromBackpack() {
  // בדיקה האם התרמיל כבר ריק
  if (backpackItems.length === 0) {
    document.getElementById("status-message").innerHTML = "התרמיל ריק! כל הציוד מסודר, בתיאבון ליד המדורה! 🔥";
    return;
  }

  // בחירת מיקום אקראי מתוך החפצים שנשארו בתרמיל
  let randomIndex = Math.floor(Math.random() * backpackItems.length);
  
  // שליפת החפץ והסרתו מתוך מערך התרמיל
  let chosenItem = backpackItems.splice(randomIndex, 1)[0];

  // העלאת מונה החפצים שנאספו ב-1
  collectedCount = collectedCount + 1;

  // הצגת החפץ באזור המתאים (מדורה או שולחן)
  addItemToZone(chosenItem);

  // עדכון המספרים והודעת החיווי על המסך
  updateStatus(chosenItem);
}

// פונקציה שיוצרת כרטיסייה לחפץ ומוסיפה אותה למדורה או לשולחן
function addItemToZone(item) {
  let cardHTML = `
    <div class="item-card">
      <div class="item-icon">${item.icon}</div>
      <div class="item-text">
        <strong>${item.name}</strong>
        <span>${item.desc}</span>
      </div>
    </div>
  `;

  // בדיקה לאן החפץ שייך והוספתו לאזור המתאים בדף
  if (item.target === "campfire") {
    document.getElementById("campfire-items").innerHTML += cardHTML;
  } else {
    document.getElementById("table-items").innerHTML += cardHTML;
  }
}

// פונקציה שמעדכנת את מונה החפצים ואת שורת המצב העליונה
function updateStatus(item) {
  document.getElementById("collected-count").innerHTML = collectedCount;
  document.getElementById("remaining-count").innerHTML = backpackItems.length;

  let destinationText = (item.target === "campfire") ? "אל אזור המדורה 🔥" : "אל שולחן הפיקניק 🧺";
  document.getElementById("status-message").innerHTML = "שלפת מהתרמיל: <strong>" + item.name + "</strong> — הועבר " + destinationText;

  // אם זה היה החפץ האחרון בתרמיל, נשנה את מראה כפתור התרמיל
  if (backpackItems.length === 0) {
    document.getElementById("backpack-box").style.opacity = "0.6";
    document.getElementById("backpack-box").style.cursor = "default";
    document.querySelector(".backpack-title").innerHTML = "התרמיל ריק!";
  }
}
