// ข้อมูลคอร์ดแบดมินตันทั้งหมด 4 ล็อก
const badmintonCourts = [
    { id: "Court 1", status: "available" },
    { id: "Court 2", status: "occupied" },
    { id: "Court 3", status: "available" },
    { id: "Court 4", status: "available" }
];

let currentLang = "th";
let selectedCourtId = null;

// อ้างอิง Element จากไฟล์ HTML
const parkingGrid = document.getElementById("parkingGrid");
const availableCounter = document.getElementById("availableCounter");
const selectedSlotInput = document.getElementById("selectedSlotInput");
const reservationForm = document.getElementById("reservationForm");
const ticketResult = document.getElementById("ticketResult");
const langToggle = document.getElementById("langToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// ฟังก์ชันสร้างและอัปเดตผังคอร์ดแบดมินตัน
function renderCourts() {
    parkingGrid.innerHTML = "";

    const freeCount = badmintonCourts.filter(c => c.status === "available").length;
    availableCounter.textContent = currentLang === "th"
        ? `ว่าง ${freeCount} / ${badmintonCourts.length} คอร์ด`
        : `${freeCount} / ${badmintonCourts.length} Courts Available`;

    badmintonCourts.forEach(court => {
        const courtDiv = document.createElement("div");
        courtDiv.classList.add("slot");

        if (court.status === "occupied") {
            courtDiv.classList.add("occupied");
        } else if (court.id === selectedCourtId) {
            courtDiv.classList.add("selected");
        } else {
            courtDiv.classList.add("available");
        }

        const statusText = getStatusLabel(court.status, court.id === selectedCourtId);
        courtDiv.innerHTML = `${court.id}<small>${statusText}</small>`;

        if (court.status === "available") {
            courtDiv.addEventListener("click", () => {
                selectedCourtId = court.id;
                selectedSlotInput.value = court.id;
                renderCourts();
            });
        }

        parkingGrid.appendChild(courtDiv);
    });
}

// ฟังก์ชันแปลสถานะใต้ชื่อคอร์ด
function getStatusLabel(status, isSelected) {
    if (status === "occupied") {
        return currentLang === "th" ? "จองแล้ว" : "Booked";
    }
    if (isSelected) {
        return currentLang === "th" ? "เลือกแล้ว" : "Selected";
    }
    return currentLang === "th" ? "ว่าง" : "Available";
}

// จัดการเมื่อกดปุ่มยืนยันการจอง
reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!selectedCourtId) {
        alert(currentLang === "th"
            ? "กรุณาคลิกเลือกคอร์ดสีเขียวที่ว่างอยู่ก่อนครับ"
            : "Please select an available green badminton court first.");
        return;
    }

    const userName = document.getElementById("userName").value.trim();
    const phoneNumber = document.getElementById("phoneNumber").value.trim();
    const timeSlot = document.getElementById("timeSlot").value;

    const courtObj = badmintonCourts.find(c => c.id === selectedCourtId);
    if (courtObj) {
        courtObj.status = "occupied";
    }

    const refCode = "UC-" + Math.floor(100000 + Math.random() * 900000);

    ticketResult.classList.remove("hidden");
    if (currentLang === "th") {
        ticketResult.innerHTML = `
            <strong>จองคอร์ดแบดมินตันสำเร็จ! (รหัส: ${refCode})</strong><br>
            สนาม: <b>${selectedCourtId}</b> | ติดต่อ: <b>${phoneNumber}</b><br>
            ผู้จอง: ${userName}<br>
            รอบเวลา: ${timeSlot}
        `;
    } else {
        ticketResult.innerHTML = `
            <strong>Court Reservation Confirmed! (Ref: ${refCode})</strong><br>
            Court: <b>${selectedCourtId}</b> | Contact: <b>${phoneNumber}</b><br>
            Name: ${userName}<br>
            Time Slot: ${timeSlot}
        `;
    }

    selectedCourtId = null;
    reservationForm.reset();
    renderCourts();
});

// ปุ่มสลับภาษา ไทย / อังกฤษ
langToggle.addEventListener("click", () => {
    currentLang = currentLang === "th" ? "en" : "th";
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-th][data-en]").forEach(el => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
    });

    selectedSlotInput.placeholder = currentLang === "th"
        ? "-- กรุณาคลิกเลือกคอร์ด --"
        : "-- Click a court on the left --";

    renderCourts();
});

// ปุ่มเปิด-ปิดเมนูบนมือถือ
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// เริ่มต้นแสดงผังคอร์ดทันทีที่โหลดหน้าเว็บ
renderCourts();
