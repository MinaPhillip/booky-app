import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Book, BookService } from '../book.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-book-details',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './book-details.component.html',
    styleUrls: ['./book-details.component.css']
})
export class BookDetailsComponent implements OnInit {

    book: Book | undefined;

    constructor(
        private route: ActivatedRoute,
        private bookService: BookService
    ) { }

    ngOnInit(): void {
        this.route.paramMap.subscribe(params => {
            const id = Number(params.get('id'));
            if (id) {
                this.bookService.getBookById(id).subscribe(book => {
                    this.book = book;
                });
            }
        });
    }

}
