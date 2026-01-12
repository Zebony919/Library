const myLibrary = [];

function Book(title, author, pages, read, id) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = id;
}

function addBookToLibrary(title, author, pages, read) {
    const id = crypto.randomUUID();

    const newBook = new Book(title, author, pages, read, id);
    myLibrary.push(newBook);
}

function displayBooks() {
    const bookContainer = document.querySelector(".book-container");
    container.innerHTML = "";

    for (let i = 0; i < myLibrary.length; i++) {
        const book = myLibrary[i];

        const card = document.createElement("div");
        card.className = "book-card";
        card.innerHTML = `
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Pages: ${book.pages}</p>
            <p>Read: ${book.read ? 'Read' : 'Not Read Yet'}</p>
        `;
    }
}