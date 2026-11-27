const KEY = 'books';
let books = [
    {
        id: 1,
        title: 'Абай жолы',
        author: 'Мұхтар Әуезов',
        read: true
    },
    {
        id: 2,
        title: '1984',
        author: 'George Orwell',
        read: false
    },
    {
        id: 3,
        title: 'Atomic Habits',
        author: 'James Clear',
        read: false
    }
];
try {
    const saved = JSON.parse(localStorage.getItem(KEY));

    if (Array.isArray(saved)) {
        books = saved;
    }
} catch (error) {
    console.log('Деректерді оқу қатесі');
}

function saveBooks() {
    localStorage.setItem(KEY, JSON.stringify(books));
}
const form = document.querySelector('#bookForm');
const titleInput = document.querySelector('#title');
const authorInput = document.querySelector('#author');
const list = document.querySelector('#bookList');
const filter = document.querySelector('#readFilter');
const total = document.querySelector('#total');
const readCount = document.querySelector('#readCount');
const bookTitles = document.querySelector('#bookTitles');
const message = document.querySelector('#message');
function renderBooks() {
    list.textContent = '';

    const readBooks = books.filter(book => book.read);

    const titles = books.map(book => book.title);

    const count = books.reduce((sum, book) => {
        return sum + (book.read ? 1 : 0);
    }, 0);

    total.textContent = books.length;
    readCount.textContent = count;

    bookTitles.textContent = 'Кітап атаулары: ' + titles.join(', ');

    const visibleBooks = filter.checked ? readBooks : books;

    visibleBooks.forEach(book => {
        const li = document.createElement('li');

        li.textContent = book.title + ' — ' + book.author;

        if (book.read) {
            li.classList.add('read');
        }

        const readBtn = document.createElement('button');

readBtn.textContent = book.read ? 'Оқылмаған' : 'Оқылды';

readBtn.addEventListener('click', () => {
    book.read = !book.read;
    saveBooks();
    renderBooks();
});

const deleteBtn = document.createElement('button');

deleteBtn.textContent = 'Жою';

deleteBtn.addEventListener('click', () => {
    books = books.filter(item => item.id !== book.id);
    saveBooks();
    renderBooks();
});

li.append(readBtn, deleteBtn);
list.append(li);
    });
}

filter.addEventListener('change', renderBooks);

renderBooks();
form.addEventListener('submit', event => {
    event.preventDefault();

    const title = titleInput.value.trim();
    const author = authorInput.value.trim();

    if (!title || !author) {
        message.textContent = 'Барлық өрістерді толтырыңыз';
        return;
    }

    message.textContent = '';

    const newBook = {
        id: Date.now(),
        title: title,
        author: author,
        read: false
    };

    books.push(newBook);
    saveBooks();

    form.reset();

    renderBooks();
});