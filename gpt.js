document.addEventListener("DOMContentLoaded", function() {
    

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

    addButton.addEventListener("click",function(){
        addForm.classList.toggle("hidden");
    });

    let booklist = [];

    function Book( BName, author, pages, status ){
        this.BName = BName;
        this.author = author;
        this.pages = pages;
        this.status = status;
    }

    function addbook(Book) {
        booklist.push(Book); 

    }

    //getting form data

    Bform.addEventListener("submit", function(event){
        event.preventDefault();

        const BName = BformForm.querySelector("#BName").value;
        const author = Bformorm.querySelector("#author").value;    
        const pages = Bformm.querySelector("#pages").value;
        const status = Bformorm.querySelector("#status").value;

        const newBook = new Book(BName, author, pages, status);

        addbook(newBook); 

        Bform.reset();
        displaybook();

        addForm.classList.add("hidden");
    });

    //creating card

    function displaybook(){
        bookholder.innerHTML='';
        booklist.forEach((book, index) => {
            const bookcard = document.createElement('div');
            const backgroundImg = 'img/bookcard2.jpg';
            bookcard.classList.add('h-72', 'w-56', 'bg-cover', 'flex', 'justify-center', 'items-center', 'rounded-2xl');
            bookcard.innerHTML = `
                <div class="bg-cover w-56 h-72 flex flex-col justify-center items-center rounded-2xl" style="background-image: url('${backgroundImg}')">
                    <h3 class="text-lg font-bold">${book.BName}</h3>
                    <p>Author: ${book.author}</p>
                    <p>Pages: ${book.pages}</p>
                    <p>Status: ${book.status}</p>
                    <button class="removeBookBtn bg-red-500 text-white px-2 py-1 mt-2 rounded" data-index="${index}">Remove</button>
                    <button class="toggleReadStatusBtn bg-blue-500 text-white px-2 py-1 mt-2 rounded" data-index="${index}">${book.status === 'read' ? 'Mark as Not Read' : 'Mark as Read'}</button>
                </div>
            `;
            bookholder.appendChild(bookcard);
        });
        
       


    }



});


