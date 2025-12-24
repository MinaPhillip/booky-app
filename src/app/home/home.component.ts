import { Component, OnInit } from '@angular/core';
import { Book, BookService } from '../book.service';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterModule, FormsModule],
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

    books: Book[] = [];
    searchTerm: string = '';

    constructor(private bookService: BookService, private router: Router) { }

    ngOnInit(): void {
        this.bookService.getBooks().subscribe(data => {
            this.books = data;
        });
    }

    searchBook(): void {
        const term = this.searchTerm.trim().toLowerCase();
        if (!term) return;

        const foundBook = this.books.find(book => book.title.toLowerCase().includes(term));

        if (foundBook) {
            this.router.navigate(['/book', foundBook.id]);
        } else {
            alert('Book not found!');
        }
    }

}
