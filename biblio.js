let books=[
    {id:1, title: "Clean Code", author:"R.Martin", price: 250, stocks: 250},
    {id:2, title: "You Don't Know JS", author:"Kyle Simpson", price: 180, stocks: 5},
    {id:3, title: "Eloquent JavaScript", author:"Marjin Haverbeke", price: 150, stocks: 0}
];
function addBook(titre, auteur, prix, stock){
    let max=0;
    for(let i=1; i<books.length; i++){
            max=books[i].id;
    }
    let ID=max+1;
    let livre={
        id:ID,
        title:titre,
        author:auteur,
        price:prix,
        stocks:stock
    };
    
    books.push(livre);
}
addBook("Les miserables", "Victor Hugo", 150, 56);
addBook("Le dernier jour d'un condamne", "Victor Hugo", 140, 33);
console.log(books);

function getBooksByAuthor(auteur){
    return books.filter(livre=>livre.author===auteur);
}

console.log(getBooksByAuthor("Kyle Simpson"));

function valeurStock(){
    let s=0;
    for(let i=0; i<books.length; i++){
        s += books[i].price * books[i].stocks;
    }
    return s;
}

console.log(valeurStock());

function updateStock(Id, newStock){
    let livre=books.find(livre=>livre.id===Id);
    if(livre){
        livre.stocks=newStock;
        return true;
    }
    return false;
}

console.log(updateStock(3, 200));

function sortByPrice() {
    books.sort((l1, l2) => l1.price - l2.price);
}

console.log(sortByPrice());