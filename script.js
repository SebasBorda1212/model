// Modal elements
const modal = document.getElementById("customModal");
const overlay = document.getElementById("overlay");
const btnInfo = document.getElementById("btnInfo");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalContentInput = document.getElementById("modalEmail");
const modalSend = document.getElementById("modalSend");

// Open modal with general info
btnInfo && btnInfo.addEventListener("click", () => {
    modalTitle.textContent = "Información general";
    // set placeholder/content if you want dynamic details
    modalContentInput.value = "";
    modal.classList.remove("hidden");
    overlay.classList.remove("hidden");
});

// Button 1 (Audi)
btn1 && btn1.addEventListener("click", () => {
    modalTitle.textContent = "Audi";
    modalContentInput.value = "";
    modal.classList.remove("hidden");
    overlay.classList.remove("hidden");
});

// Button 2 (Mazda)
btn2 && btn2.addEventListener("click", () => {
    modalTitle.textContent = "Mazda";
    modalContentInput.value = "";
    modal.classList.remove("hidden");
    overlay.classList.remove("hidden");
});

// Close handlers
closeModal && closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
    overlay.classList.add("hidden");
});

overlay && overlay.addEventListener("click", (e) => {
    // close when clicking on overlay (not inside modal)
    if (e.target === overlay) {
        modal.classList.add("hidden");
        overlay.classList.add("hidden");
    }
});

// Example: "Enviar" button behaviour (you can replace with fetch)
modalSend && modalSend.addEventListener("click", () => {
    const email = modalContentInput.value.trim();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        alert("Por favor ingresa un correo válido.");
        return;
    }
    // Simular envío
    modal.classList.add("hidden");
    overlay.classList.add("hidden");
    alert("Gracias — correo registrado: " + email);
});
