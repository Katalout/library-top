"use strict";

const myLibrary = [];
const body = document.querySelector("body");
const main = document.querySelector("main");

function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    //the info function could go into prototypeee
    this.info = function () {
        return `${this.title} by ${this.author}, ${this.pages} pages long, ${this.read}.`;
    };
    this.id = crypto.randomUUID();
};

function addBookToLibrary(title, author, pages, read) {
    // take params, create a book then store it in the array
    let newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
};

function updateLibrary() {
    //well with this i reset and recreate cards upon submit, probably not the best performance solution but hey i don't have to consider this yettttt    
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
        card.appendChild(par);
    })
};

addBookToLibrary("The Hobbit", "J.R.R.Tolkien", 295, "read");
addBookToLibrary("Emez, the book", "Nennye", 100, "not read yet");
addBookToLibrary("Amaz, a novel", "Bastya", 99, "not read yet");

console.log(myLibrary);

updateLibrary();

// create function to (loop through array of books and) display each book on the pageeeeeeeeeee


/* const card = document.querySelector(".card"); */



//write function that fetches the input values from the form, and passes them to the addBookToLibrary function upon submitting, creating a new book.
//returnValue? looks like this is only either "submitted" or "cancelled" upon closing dialog.

const title = document.querySelector("#title");
const author = document.querySelector("#author");
const pages = document.querySelector("#pages");
const read = document.querySelector("#read");
const confirmButton = document.querySelector("#confirm");

function submitForm() {
    addBookToLibrary(title.value, author.value, pages.value, read.value);
    console.log(myLibrary[myLibrary.length - 1]);
    updateLibrary();
};

confirmButton.addEventListener("click", submitForm);

//next: add button to remove card+book
