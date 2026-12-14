const myLibrary = [];

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.toggleRead = function () {
    this.read = !this.read;
}

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

function displayBooks() {
    const container = document.getElementById("library");
    container.innerHTML = "";
    myLibrary.forEach((book) => {
        const card = document.createElement("div");
        card.dataset.id = book.id;
        card.textContent = book.title + " oleh " + book.author + " - " + (book.read ? "Sudah dibaca" : "Belum dibaca");
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Hapus";
        card.appendChild(deleteBtn);
        deleteBtn.addEventListener("click", () => {
            // 1. cari posisi buku di myLibrary yang id-nya sama dengan book.id
            const posisi = myLibrary.findIndex((b) => b.id === book.id);
            // 2. hapus buku di posisi itu
            myLibrary.splice(posisi, 1)
            // 3. tampilkan ulang halaman
            displayBooks();
        });
        const readBtn = document.createElement("button");
        readBtn.textContent = "Ubah status";
        card.appendChild(readBtn);
        readBtn.addEventListener("click", () => {
            // isi sendiri: panggil pembalik, lalu gambar ulang halaman
            book.toggleRead();
            displayBooks();
        });
        container.appendChild(card);
    });
}

addBookToLibrary("Atomic Habits", "James Clear", 320, true);
addBookToLibrary("Buku kedua", "Penulis kedua", 200, false);
displayBooks();

const dialog = document.getElementById("book-dialog");
const form = document.getElementById("book-form");
const newBookBtn = document.getElementById("new-book-btn");

newBookBtn.addEventListener("click", () => {
    dialog.showModal();
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;
    const read = document.getElementById("read").checked;
    addBookToLibrary(title, author, pages, read);
    displayBooks();
    dialog.close();
    form.reset();
});