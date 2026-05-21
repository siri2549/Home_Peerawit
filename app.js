const STORAGE_KEY = "houseSelectionBoardHomes";
const PLACEHOLDER_IMAGE = "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1600&auto=format&fit=crop";

const starterHomes = [
  {
    id: 1,
    title: "บ้านเดี่ยว เมืองเอก ใกล้ม.รังสิต",
    price: "เช่า 28,000 บาท/เดือน",
    location: "เมืองเอก, รังสิต, ปทุมธานี",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Muang+Ake+Rangsit",
    cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"
    ],
    bedrooms: "3",
    bathrooms: "3",
    parking: "2",
    area: "52 ตร.วา",
    highlight: "ใกล้มหาวิทยาลัย เดินทางง่าย เหมาะกับครอบครัวหรืออยู่ระหว่างเรียน",
    details: "บ้านเดี่ยว 2 ชั้น มีพื้นที่รอบบ้าน ห้องนั่งเล่นกว้าง แอร์บางห้อง ใกล้ร้านอาหารและทางเข้าออกหมู่บ้าน",
    appointment: "นัดดูบ้าน: เสาร์ 25 พ.ค. เวลา 10:30 น.",
    note: "เช็กความอึดอัดภายในบ้าน แสงแดด ทิศทางลม เสียงรบกวน ค่าส่วนกลาง และสภาพเพื่อนบ้าน",
    contact: "คุณเจ้าของบ้าน 08x-xxx-xxxx",
    status: "น่าสนใจมาก"
  },
  {
    id: 2,
    title: "ทาวน์โฮม ดอนเมือง-รังสิต",
    price: "ขาย 3.29 ล้านบาท",
    location: "ดอนเมือง-รังสิต",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Don+Mueang+Rangsit",
    cover: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1600&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1600&auto=format&fit=crop"
    ],
    bedrooms: "3",
    bathrooms: "2",
    parking: "1",
    area: "22 ตร.วา",
    highlight: "ราคาจับต้องง่าย ใกล้ทางด่วนและสนามบินดอนเมือง",
    details: "ทาวน์โฮม 2 ชั้น สภาพดี เหมาะสำหรับเริ่มต้นครอบครัวหรือปล่อยเช่า",
    appointment: "นัดหมาย: รอคอนเฟิร์มกับเซลล์",
    note: "ถามค่าส่วนกลาง ประวัติน้ำท่วม และที่จอดรถหน้าบ้าน",
    contact: "ฝ่ายขายโครงการ",
    status: "รอเทียบราคา"
  }
];

let homes = loadHomes();
let selectedId = homes[0]?.id || null;
let activeImage = homes[0]?.cover || PLACEHOLDER_IMAGE;

const houseList = document.getElementById("houseList");
const detailPanel = document.getElementById("detailPanel");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");

const modalBackdrop = document.getElementById("modalBackdrop");
const houseForm = document.getElementById("houseForm");
const modalTitle = document.getElementById("modalTitle");

document.getElementById("openAddModalBtn").addEventListener("click", () => openModal());
document.getElementById("openAddModalBtn2").addEventListener("click", () => openModal());
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("cancelBtn").addEventListener("click", closeModal);
document.getElementById("exportBtn").addEventListener("click", exportHomes);
document.getElementById("importFile").addEventListener("change", importHomes);
searchInput.addEventListener("input", render);
statusFilter.addEventListener("change", render);

modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) closeModal();
});

houseForm.addEventListener("submit", (event) => {
  event.preventDefault();
  saveHouseFromForm();
});

function loadHomes() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return starterHomes;
  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length ? parsed : starterHomes;
  } catch {
    return starterHomes;
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(homes));
}

function render() {
  renderStatusOptions();
  renderHouseList();
  renderDetail();
}

function getFilteredHomes() {
  const query = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;

  return homes.filter((home) => {
    const searchable = [
      home.title,
      home.price,
      home.location,
      home.highlight,
      home.details,
      home.appointment,
      home.note,
      home.contact,
      home.status
    ].join(" ").toLowerCase();

    const matchText = !query || searchable.includes(query);
    const matchStatus = status === "ทั้งหมด" || home.status === status;

    return matchText && matchStatus;
  });
}

function renderStatusOptions() {
  const current = statusFilter.value || "ทั้งหมด";
  const statuses = ["ทั้งหมด", ...new Set(homes.map((h) => h.status).filter(Boolean))];

  statusFilter.innerHTML = statuses
    .map((status) => `<option value="${escapeHtml(status)}">${escapeHtml(status)}</option>`)
    .join("");

  statusFilter.value = statuses.includes(current) ? current : "ทั้งหมด";
}

function renderHouseList() {
  const filteredHomes = getFilteredHomes();

  if (!filteredHomes.length) {
    houseList.innerHTML = `
      <div class="empty-state">
        <h3>ไม่พบบ้านที่ค้นหา</h3>
        <p class="muted">ลองเปลี่ยนคำค้นหาหรือสถานะดูอีกครั้ง</p>
      </div>
    `;
    return;
  }

  houseList.innerHTML = filteredHomes.map((home) => `
    <article class="house-card ${home.id === selectedId ? "active" : ""}" data-select-id="${home.id}">
      <div class="house-card-inner">
        <img src="${safeImage(home.cover)}" alt="${escapeHtml(home.title)}" onerror="this.src='${PLACEHOLDER_IMAGE}'">
        <div class="house-card-content">
          <div class="card-topline">
            <span class="status-pill">${escapeHtml(home.status || "ยังไม่ระบุ")}</span>
            <div class="mini-actions">
              <button class="icon-btn" data-edit-id="${home.id}" title="แก้ไข">✎</button>
              <button class="icon-btn" data-delete-id="${home.id}" title="ลบ">×</button>
            </div>
          </div>
          <h3>${escapeHtml(home.title)}</h3>
          <p class="price">${escapeHtml(home.price || "ยังไม่ระบุราคา")}</p>
          <p class="location">📍 ${escapeHtml(home.location || "ยังไม่ระบุทำเล")}</p>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll("[data-select-id]").forEach((card) => {
    card.addEventListener("click", () => {
      const id = Number(card.dataset.selectId);
      selectedId = id;
      const home = homes.find((item) => item.id === id);
      activeImage = home?.cover || PLACEHOLDER_IMAGE;
      render();
    });
  });

  document.querySelectorAll("[data-edit-id]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      openModal(Number(button.dataset.editId));
    });
  });

  document.querySelectorAll("[data-delete-id]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      deleteHouse(Number(button.dataset.deleteId));
    });
  });
}

function renderDetail() {
  const home = homes.find((item) => item.id === selectedId) || homes[0];

  if (!home) {
    detailPanel.innerHTML = `
      <div class="empty-state">
        <h2>ยังไม่มีข้อมูลบ้าน</h2>
        <p>กด “เพิ่มบ้านใหม่” เพื่อเริ่มใส่ข้อมูลได้เลย</p>
      </div>
    `;
    return;
  }

  selectedId = home.id;
  const gallery = normalizeGallery(home);

  detailPanel.innerHTML = `
    <div class="detail-hero">
      <div class="image-stage">
        <img id="mainImage" src="${safeImage(activeImage || home.cover)}" alt="${escapeHtml(home.title)}" onerror="this.src='${PLACEHOLDER_IMAGE}'">
        <div class="image-gradient"></div>
        <div class="detail-title">
          <span class="status-pill">${escapeHtml(home.status || "ยังไม่ระบุ")}</span>
          <span class="status-pill">${escapeHtml(home.price || "ยังไม่ระบุราคา")}</span>
          <h2>${escapeHtml(home.title)}</h2>
          <p>📍 ${escapeHtml(home.location || "ยังไม่ระบุทำเล")}</p>
        </div>
      </div>

      <div class="detail-body">
        <div class="stats">
          <div class="stat"><small>ห้องนอน</small><strong>${escapeHtml(home.bedrooms || "-")}</strong></div>
          <div class="stat"><small>ห้องน้ำ</small><strong>${escapeHtml(home.bathrooms || "-")}</strong></div>
          <div class="stat"><small>ที่จอดรถ</small><strong>${escapeHtml(home.parking || "-")}</strong></div>
          <div class="stat"><small>พื้นที่</small><strong>${escapeHtml(home.area || "-")}</strong></div>
        </div>

        <div class="gallery">
          ${gallery.map((image, index) => `
            <button data-image="${escapeHtml(image)}" title="ดูรูปที่ ${index + 1}">
              <img src="${safeImage(image)}" alt="รูปบ้าน ${index + 1}" onerror="this.src='${PLACEHOLDER_IMAGE}'">
            </button>
          `).join("")}
        </div>
      </div>
    </div>

    <div class="info-grid">
      ${infoCard("⭐ จุดเด่นบ้าน", home.highlight)}
      ${infoCard("📝 รายละเอียด", home.details)}
      ${infoCard("📅 นัดหมาย", home.appointment)}
      ${infoCard("📌 โน้ตส่วนตัว", home.note)}
    </div>

    <div class="map-card">
      <div>
        <strong>☎️ ${escapeHtml(home.contact || "ยังไม่ระบุผู้ติดต่อ")}</strong>
        <p>กดปุ่มเพื่อเปิด Google Maps และนำทางไปยังบ้านหลังนี้</p>
      </div>
      <a class="btn btn-primary" href="${escapeHtml(home.mapUrl || "https://www.google.com/maps")}" target="_blank" rel="noreferrer">นำทาง Google Maps</a>
      <button class="btn btn-light" data-copy-map>คัดลอกลิงก์</button>
    </div>
  `;

  document.querySelectorAll("[data-image]").forEach((button) => {
    button.addEventListener("click", () => {
      activeImage = button.dataset.image;
      renderDetail();
    });
  });

  const copyBtn = document.querySelector("[data-copy-map]");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(home.mapUrl || "");
        copyBtn.textContent = "คัดลอกแล้ว ✓";
        setTimeout(() => copyBtn.textContent = "คัดลอกลิงก์", 1200);
      } catch {
        alert("คัดลอกไม่ได้ กรุณาคัดลอกลิงก์เองจากช่องข้อมูล");
      }
    });
  }
}

function infoCard(title, content) {
  return `
    <article class="info-card">
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(content || "ยังไม่ได้ใส่ข้อมูล")}</p>
    </article>
  `;
}

function normalizeGallery(home) {
  const gallery = Array.isArray(home.gallery) ? home.gallery.filter(Boolean) : [];
  const allImages = [home.cover, ...gallery].filter(Boolean);
  return [...new Set(allImages)].length ? [...new Set(allImages)] : [PLACEHOLDER_IMAGE];
}

function openModal(id = null) {
  houseForm.reset();
  document.getElementById("houseId").value = id || "";
  modalTitle.textContent = id ? "แก้ไขข้อมูลบ้าน" : "เพิ่มข้อมูลบ้านใหม่";

  if (id) {
    const home = homes.find((item) => item.id === id);
    if (home) {
      setValue("title", home.title);
      setValue("price", home.price);
      setValue("location", home.location);
      setValue("mapUrl", home.mapUrl);
      setValue("cover", home.cover);
      setValue("status", home.status);
      setValue("bedrooms", home.bedrooms);
      setValue("bathrooms", home.bathrooms);
      setValue("parking", home.parking);
      setValue("area", home.area);
      setValue("contact", home.contact);
      setValue("galleryText", (home.gallery || []).join("\n"));
      setValue("highlight", home.highlight);
      setValue("details", home.details);
      setValue("appointment", home.appointment);
      setValue("note", home.note);
    }
  }

  modalBackdrop.classList.remove("hidden");
}

function closeModal() {
  modalBackdrop.classList.add("hidden");
}

function saveHouseFromForm() {
  const id = Number(getValue("houseId"));
  const gallery = getValue("galleryText")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  const houseData = {
    id: id || Date.now(),
    title: getValue("title") || "บ้านใหม่ที่เพิ่มเข้ามา",
    price: getValue("price") || "ยังไม่ระบุราคา",
    location: getValue("location") || "ยังไม่ระบุทำเล",
    mapUrl: getValue("mapUrl") || "https://www.google.com/maps",
    cover: getValue("cover") || gallery[0] || PLACEHOLDER_IMAGE,
    gallery,
    bedrooms: getValue("bedrooms") || "-",
    bathrooms: getValue("bathrooms") || "-",
    parking: getValue("parking") || "-",
    area: getValue("area") || "-",
    highlight: getValue("highlight") || "ยังไม่ได้ใส่จุดเด่น",
    details: getValue("details") || "ยังไม่ได้ใส่รายละเอียด",
    appointment: getValue("appointment") || "ยังไม่ได้นัดหมาย",
    note: getValue("note") || "ยังไม่ได้ใส่โน้ต",
    contact: getValue("contact") || "ยังไม่ระบุผู้ติดต่อ",
    status: getValue("status") || "เพิ่มใหม่"
  };

  if (id) {
    homes = homes.map((home) => home.id === id ? houseData : home);
  } else {
    homes = [houseData, ...homes];
  }

  selectedId = houseData.id;
  activeImage = houseData.cover;
  persist();
  closeModal();
  render();
}

function deleteHouse(id) {
  const home = homes.find((item) => item.id === id);
  if (!home) return;

  const ok = confirm(`ต้องการลบ "${home.title}" ใช่ไหม?`);
  if (!ok) return;

  homes = homes.filter((item) => item.id !== id);

  if (selectedId === id) {
    selectedId = homes[0]?.id || null;
    activeImage = homes[0]?.cover || PLACEHOLDER_IMAGE;
  }

  persist();
  render();
}

function exportHomes() {
  const blob = new Blob([JSON.stringify(homes, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "house-selection-data.json";
  link.click();
  URL.revokeObjectURL(url);
}

function importHomes(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (!Array.isArray(imported)) throw new Error("Invalid format");

      homes = imported.map((item, index) => ({
        id: item.id || Date.now() + index,
        title: item.title || "บ้านที่นำเข้า",
        price: item.price || "",
        location: item.location || "",
        mapUrl: item.mapUrl || "https://www.google.com/maps",
        cover: item.cover || PLACEHOLDER_IMAGE,
        gallery: Array.isArray(item.gallery) ? item.gallery : [],
        bedrooms: item.bedrooms || "",
        bathrooms: item.bathrooms || "",
        parking: item.parking || "",
        area: item.area || "",
        highlight: item.highlight || "",
        details: item.details || "",
        appointment: item.appointment || "",
        note: item.note || "",
        contact: item.contact || "",
        status: item.status || "นำเข้า"
      }));

      selectedId = homes[0]?.id || null;
      activeImage = homes[0]?.cover || PLACEHOLDER_IMAGE;
      persist();
      render();
      alert("นำเข้าข้อมูลสำเร็จ");
    } catch {
      alert("ไฟล์ JSON ไม่ถูกต้อง กรุณาใช้ไฟล์ที่ Export จากเว็บนี้");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function getValue(id) {
  return document.getElementById(id).value.trim();
}

function setValue(id, value) {
  document.getElementById(id).value = value || "";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function safeImage(value) {
  const image = value || PLACEHOLDER_IMAGE;
  return escapeHtml(image);
}

render();
