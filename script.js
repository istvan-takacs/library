const myLibrary = [];

// Class notation for book class instead of constructor
class Book {
    constructor(title, author, pages, read) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
        this.id = crypto.randomUUID()
    }
    markRead() {
        this.read = !this.read;
    }
}

// Add book to library array
function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
}

// Clears and Displays library array
function displayBooks(library) {
    const libraryGrid = document.getElementById("library-grid")
    libraryGrid.innerHTML = "";

    library.forEach(book => {
        let bookCard = document.createElement("div");
        bookCard.classList.add("book-card");
        libraryGrid.appendChild(bookCard);

        let bookTitle = document.createElement("p");
        bookTitle.classList.add("title");
        bookTitle.textContent = book.title;
        bookCard.appendChild(bookTitle);

        let bookAuthor = document.createElement("p");
        bookAuthor.classList.add("author");
        bookAuthor.textContent = book.author;
        bookCard.appendChild(bookAuthor);

        let bookPages = document.createElement("p");
        bookPages.classList.add("pages");
        bookPages.textContent = book.pages;
        bookCard.appendChild(bookPages);

        let bookRead = document.createElement("p");
        bookRead.classList.add("read");
        bookRead.textContent = book.read;
        bookCard.appendChild(bookRead);

        // Buttons for the book cards
        let bookCardActions = document.createElement("div");
        bookCardActions.classList.add("actions");
        bookCard.appendChild(bookCardActions);

        let removeBtn = document.createElement("button");
        removeBtn.classList.add("remove-btn");
        removeBtn.textContent = "Remove";
        bookCardActions.appendChild(removeBtn);

        let readBtn = document.createElement("button");
        readBtn.classList.add("toggle-read-btn");
        book.read === true ? readBtn.classList.add("unread") : readBtn.classList.add("read");
        readBtn.textContent = book.read ? "Mark unread" : "Mark read";
        bookCardActions.appendChild(readBtn);

        bookCard.dataset.id = book.id;

        // Add event listener to remove button
        removeBtn.addEventListener("click", () => {
            const id = bookCard.dataset.id;
            bookCard.remove();
            let bookIndex = myLibrary.findIndex( (book) => book.id === id);
            myLibrary.splice(bookIndex, 1);
        })

        // Add event listener for the read button
        readBtn.addEventListener("click", () => {
            const bookObject = myLibrary.find((book) => book.id === bookCard.dataset.id);
            bookObject.markRead();
            readBtn.classList.toggle("read");
            readBtn.classList.toggle("unread");
            readBtn.textContent = bookObject.read ? "Mark unread" : "Mark read";
            bookRead.textContent = bookObject.read;
        })
    });

}

const dialogWindow = document.getElementById("book-dialog");
const addNewBookBtn = document.getElementById("new-book-btn");
const cancelDialogBtn = document.getElementById("cancel-btn");
const submitBtn = document.getElementById("submit-btn");

// Event listeners
addNewBookBtn.addEventListener("click", () => {
    dialogWindow.showModal();
})

cancelDialogBtn.addEventListener("click", () => {
    const errorArray = document.querySelectorAll("form .error");
    errorArray.forEach(errorSpan => errorSpan.textContent = "");
    dialogWindow.close();
})

submitBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const title = document.getElementById("title");
    const author = document.getElementById("author");
    const pages = document.getElementById("pages");
    const read = document.getElementById("read");

    const fieldArray = [title, author, pages];
    const errorArray = document.querySelectorAll("form .error");
    errorArray.forEach(errorSpan => errorSpan.textContent = "");

    let formIsValid = true;
    for (let i = 0; i < 3; i++) {
        if (fieldArray[i].validity.valueMissing) {
            errorArray[i].textContent = `This book must have the following attribute: ${fieldArray[i].name}`;
            formIsValid = false;
        } else if (fieldArray[i].validity.rangeUnderflow) { 
            errorArray[i].textContent = `Pages must be at least ${pages.min}.`;
            formIsValid = false;
        }
    }
    if (!formIsValid) return;

    addBookToLibrary(title.value.trim(), author.value.trim(), pages.value, read.checked);
    displayBooks(myLibrary);
    document.getElementById("book-form").reset();
    dialogWindow.close();
})



