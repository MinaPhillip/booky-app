import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BookService, Book } from '../book.service';

@Component({
    selector: 'app-add-book',
    standalone: true,
    imports: [CommonModule, RouterModule, ReactiveFormsModule],
    templateUrl: './add-book.component.html',
    styleUrls: ['./add-book.component.css']
})
export class AddBookComponent {
    bookForm: FormGroup;

    constructor(private fb: FormBuilder, private bookService: BookService, private router: Router) {
        this.bookForm = this.fb.group({
            title: ['', Validators.required],
            author: ['', Validators.required],
            isbn: ['', Validators.required],
            genre: ['', Validators.required],
            image: [''], // Optional
            description: ['', Validators.required]
        });
    }

    onSubmit() {
        if (this.bookForm.valid) {
            const newBook: Book = {
                id: 0,
                ...this.bookForm.value
            };
            this.bookService.addBook(newBook);
            alert('Book added successfully!');
            this.router.navigate(['/']);
        }
    }
}
