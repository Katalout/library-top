"use strict";

const myLibrary = [];
const body = document.querySelector("body");
const main = document.querySelector("main");

class Book {
    constructor(title, author, pages, read) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
        this.id = crypto.randomUUID();
    }
    info() {
        return `${this.title} by ${this.author}, ${this.pages} pages long, ${this.read}.`;
    }
    toggleRead(event) {
        this.read = (this.read === "read") ? "not read yet" : "read";
        event.target.previousElementSibling.textContent = this.info();
    };
}

function addBookToLibrary(title, author, pages, read) {
    let newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
};

function updateLibrary() {
    main.innerHTML = "";
    myLibrary.forEach((book) => {
        let h2 = document.createElement("h2");
        let card = document.createElement("div");
        h2.textContent = book.title;
        main.appendChild(card);
        card.appendChild(h2);
        card.classList.add("card", "shadow");
        let par = document.createElement("p");
        par.textContent = book.info();
        par.dataset.idnr = book.id;
        card.appendChild(par);

        let toggleButton = document.createElement("button");
        card.appendChild(toggleButton);
        toggleButton.textContent = "Toggle read status";
        toggleButton.addEventListener("click", book.toggleRead.bind(book));

        let deleteButton = document.createElement("button");
        card.appendChild(deleteButton);
        deleteButton.textContent = "Delete";
        deleteButton.dataset.idnr = book.id;
        deleteButton.addEventListener("click", removeBook);
        //nmkayy esmost updatelje a szövegettt
    })
};

addBookToLibrary("The Hobbit", "J.R.R.Tolkien", 295, "read");
addBookToLibrary("Emez, the book", "Nennye", 100, "not read yet");
addBookToLibrary("Amaz, a novel", "Bastya", 99, "not read yet");

console.log(myLibrary);

updateLibrary();

const title = document.querySelector("#title");
const author = document.querySelector("#author");
const pages = document.querySelector("#pages");
const read = document.querySelector("#read");
const confirmButton = document.querySelector("#confirm");
const form = document.querySelector("form");

function submitForm() {
    addBookToLibrary(title.value, author.value, pages.value, read.value);
    console.log(myLibrary[myLibrary.length - 1]);
    updateLibrary();
};

confirmButton.addEventListener("click", () => {
    if (form.checkValidity()) {
        submitForm();
        document.querySelector("dialog").close()
    }
});

function removeBook(event) {
    const button = event.target;
    const removableID = button.dataset.idnr;
    console.log(removableID);
    let removableBookIndex = myLibrary.findIndex((book) => book.id == removableID);
    console.log(removableBookIndex);
    myLibrary.splice(removableBookIndex, 1);
    console.log(myLibrary);
    updateLibrary();
};

title.addEventListener("input", (event) => {
    console.log("vmi törtenik");
    title.setCustomValidity("");
    if (title.validity.valueMissing) {
        console.log("missingggg");
        title.setCustomValidity("Gimme a title bih");
    } else if (title.validity.tooShort) { title.setCustomValidity("3 chars or moreeee biih"); } else {
        title.setCustomValidity("");
    }
});

console.log(title.willValidate);



