class book{
    constructor(tittle, author,){
        this.tittle=tittle;
        this.author=author
    }
}
class FictionBook extends book {
        constructor(tittle, author,){
        super(tittle,author);
    }
    Disply(){
        console.log(`Fiction-book: Tittle: ${this.tittle} Author: ${this.author}`)
    }
}
class NonFictionBook extends book {
        constructor(tittle, author,){
        super(tittle,author);
    }
    Disply(){
        console.log(`Non-Fiction-book: Tittle: ${this.tittle} Author: ${this.author}`)
    }
}
const ficobj=new FictionBook("Haqeeqat","Hamza");
const nonficobj=new NonFictionBook("Bewafa","Haali");
ficobj.Disply();
nonficobj.Disply();
