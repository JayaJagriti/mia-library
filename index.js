document.addEventListener("DOMContentLoaded", function() {

    var music = new Audio('music.mp3');
    music.loop = true;
    music.play();

    const addButton = document.querySelector("#Add");
    const addForm = document.querySelector("#addform");
    const bookholder = document.querySelector('#bookholder');
    const Bform = document.querySelector("#Bform");

    addButton.addEventListener("mouseover", function(){
        document.querySelector("#Add-txt").classList.remove("invisible");
    });

    addButton.addEventListener("mouseout", function(){
        document.querySelector("#Add-txt").classList.add("invisible");
    });

    addButton.addEventListener("click", function(){
        addForm.classList.toggle("hidden");
        Glass.classList.toggle("hidden");
    });
    function saveBooks() {
    localStorage.setItem("booklist", JSON.stringify(booklist));
    }


    //let booklist = [];
    let booklist = JSON.parse(localStorage.getItem("booklist")) || [];


    function Book(BName, author, pages, status) {
        this.BName = BName;
        this.author = author;
        this.pages = pages;
        this.status = status;
    }

    function addbook(book) {
        booklist.push(book);
    }

    // Getting form data
    Bform.addEventListener("submit", function(event){
        event.preventDefault();

        const BName = Bform.querySelector("#BName").value; // Corrected form reference
        const author = Bform.querySelector("#author").value; // Corrected form reference
        const pages = Bform.querySelector("#pages").value; // Corrected form reference
        const status = Bform.querySelector("#status").value; // Corrected form reference

        const newBook = new Book(BName, author, pages, status);

        addbook(newBook);
        saveBooks();
        Bform.reset();
        displaybook();

        addForm.classList.add("hidden");
        Glass.classList.toggle("hidden");
    });

    // Creating card
    function displaybook() {
        bookholder.innerHTML = '';
        booklist.forEach((book, index) => {
            const bookcard = document.createElement('div');
            const backgroundImg = 'img/form5.jpg';
            bookcard.classList.add('h-96', 'w-56', 'bg-cover', 'flex', 'justify-center', 'items-center', 'rounded-2xl');
            bookcard.innerHTML = `
                <div class="relative font-['Merienda'] text-[#10434e] text-lg font-normal  bg-cover w-56 h-80 flex flex-col justify-center items-center rounded-2xl" style="background-image: url('${backgroundImg}')">
                    <button class=" deletebtn absolute mb-[19rem] ml-52 w-9" data-index="${index}"><img src="img/cross.png" alt=""></button>
                    <h3 class="bg-white/70 backdrop-blur text-xl font-bold backdrop-contrast-500 bg-cyan-900/30 ">${book.BName}</h3>
                    <p class="bg-white/70 backdrop-blur">Author: ${book.author}</p>
                    <p class="bg-white/70 backdrop-blur">Pages: ${book.pages}</p>
                    <p class="status bg-white/70 backdrop-blur" data-index="${index}" style="cursor: pointer;color: #780000; text-decoration: underline;">Status: ${book.status}</p>
                </div>
            `;
            bookholder.appendChild(bookcard);
        });
        const cross = document.querySelectorAll(".deletebtn");
        cross.forEach(button => {
            button.addEventListener('click', function(event){
                const index = button.getAttribute('data-index');
                booklist.splice(index,1);
                saveBooks();
                displaybook();
    
            });
        });

        const statuses = document.querySelectorAll('.status');
        statuses.forEach(status => {
        status.addEventListener('click', function(event){
        const index = status.getAttribute("data-index");
        const book = booklist[index];
       // book.status = book.status === 'read' ? 'not read' : 'read';
        const status = Bform.querySelector("#status").value.toLowerCase();

        saveBooks();
        displaybook();
    });
});

    }
    displaybook();

});
