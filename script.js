function gantiFoto(file, nama, el) {
    let img = document.getElementById("foto");
    let teks = document.getElementById("namaFoto");

    img.style.display = "block";
    img.src = "https://via.placeholder.com/250?text=Loading...";

    setTimeout(() => {
        img.src = file;
        teks.innerText = nama;
    }, 500);

    let rows = document.querySelectorAll("table tr");
    rows.forEach(r => r.style.background = "");

    el.parentElement.style.background = "#bae6fd";

    img.scrollIntoView({ behavior: "smooth" });
}

function cariNama() {
    let input = document.getElementById("search").value.toLowerCase();
    let rows = document.querySelectorAll("table tr");

    rows.forEach((row, index) => {
        if (index === 0) return;
        let nama = row.cells[1].innerText.toLowerCase();
        row.style.display = nama.includes(input) ? "" : "none";
    });
}

document.getElementById("foto").onclick = function() {
    let modal = document.getElementById("modal");
    let modalImg = document.getElementById("modalImg");

    modal.style.display = "flex";
    modalImg.src = this.src;
}

function tutupModal() {
    document.getElementById("modal").style.display = "none";
}

function toggleDark() {
    document.body.classList.toggle("dark");
}

function scrollTopPage() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

window.onscroll = function() {
    let btn = document.getElementById("topBtn");
    btn.style.display = window.scrollY > 200 ? "block" : "none";
}