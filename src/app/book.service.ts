import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Book {
  id: number;
  title: string;
  author: string;
  image: string;
  description: string;
  genre: string;
  isbn: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private books: Book[] = [
    {
      id: 1,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      image: 'assets/Pride and Prejudice.jpg',
      genre: 'Classic Fiction',
      isbn: '12345678',
      description: 'Pride and Prejudice follows the turbulent relationship between Elizabeth Bennet, the daughter of a country gentleman, and Fitzwilliam Darcy, a rich aristocratic landowner. They must overcome the titular sins of pride and prejudice in order to fall in love and marry.'
    },
    {
      id: 2,
      title: 'The Old Man and The Sea',
      author: 'Ernest Hemingway',
      image: 'assets/the-old-man-and-the-sea.jpg',
      genre: 'Literary Fiction',
      isbn: '23456789',
      description: 'The Old Man and the Sea tells the story of a battle between an aging, experienced fisherman, Santiago, and a large marlin. The story opens with Santiago having gone 84 days without catching a fish, and now being seen as "salao", the worst form of unlucky.'
    },
    {
      id: 3,
      title: 'Harry Potter and the Sorcerer’s Stone',
      author: 'J.K. Rowling',
      image: 'assets/Harry Potter.jpeg',
      genre: 'Fantasy',
      isbn: '34567890',
      description: 'Harry Potter has never even heard of Hogwarts when the letters start dropping on the doormat at number four, Privet Drive. Addressed in green ink on yellowish parchment with a purple seal, they are swiftly confiscated by his grisly aunt and uncle.'
    },
    {
      id: 4,
      title: 'The Hobbit',
      author: 'J.R.R. Tolkien',
      image: 'assets/The Hobbit.jpg',
      genre: 'Adventure, Fiction',
      isbn: '45678901',
      description: `The Hobbit follows the journey of Bilbo Baggins, a comfort-loving hobbit living in the peaceful Shire. His quiet life is disrupted when Gandalf, a wise and mysterious wizard, and thirteen dwarves led by Thorin Oakenshield arrive at his doorstep. They invite Bilbo to join their quest to reclaim the Lonely Mountain and its treasure from the fearsome dragon Smaug. Though hesitant at first, Bilbo is persuaded to become the company’s “burglar.”
      The journey takes them across Middle-earth, through dark forests, treacherous mountains, and perilous rivers. Bilbo gradually grows from a timid hobbit into a clever and courageous adventurer. He encounters trolls, goblins, giant spiders, and wood elves, often using his wits to save the company. A pivotal moment occurs when Bilbo encounters Gollum in the depths of the Misty Mountains. There, he acquires a mysterious ring that grants invisibility, unknowingly setting the stage for events in Tolkien’s later epic, The Lord of the Rings.
      As they approach the Lonely Mountain, Bilbo faces moral and physical challenges. He confronts Smaug, cleverly discerning the dragon’s weak spot, but Smaug flies off to attack nearby Lake-town in retaliation. Thorin, obsessed with reclaiming the treasure, becomes increasingly prideful and distrustful. When Thorin falls in battle during the ensuing conflict with rival human, elf, and goblin forces, he makes peace with Bilbo, realizing the destructive power of greed.
      In the end, Bilbo declines a share of the treasure and returns home to the Shire, forever changed by his adventures. Though life resumes its quiet rhythm, Bilbo carries the lessons of courage, friendship, and humility, proving that even the smallest person can change the course of the world.`
    }
  ];

  constructor() { }

  getBooks(): Observable<Book[]> {
    return of(this.books);
  }

  getBookById(id: number): Observable<Book | undefined> {
    const book = this.books.find(b => b.id === id);
    return of(book);
  }

  addBook(book: Book): void {
    const maxId = this.books.length > 0 ? Math.max(...this.books.map(b => b.id)) : 0;
    book.id = maxId + 1;
    if (!book.isbn) {
      throw new Error('ISBN is required');
    }
    this.books.push(book);
  }

  updateBook(updatedBook: Book): void {
    const index = this.books.findIndex(b => b.isbn === updatedBook.isbn);
    if (index !== -1) {
      updatedBook.id = this.books[index].id;
      this.books[index] = updatedBook;
    }
  }

  deleteBook(isbn: string): void {
    this.books = this.books.filter(b => b.isbn !== isbn);
  }
}
