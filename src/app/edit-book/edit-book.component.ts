import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BookService, Book } from '../book.service';

@Component({
    selector: 'app-edit-book',
    standalone: true,
    imports: [CommonModule, RouterModule, ReactiveFormsModule],
    templateUrl: './edit-book.component.html',
    styleUrls: ['./edit-book.component.css']
})
export class EditBookComponent {
    bookForm: FormGroup;

    constructor(private fb: FormBuilder, private bookService: BookService, private router: Router) {
        this.bookForm = this.fb.group({
            title: ['', Validators.required],
            author: ['', Validators.required],
            isbn: ['', Validators.required],
            genre: ['', Validators.required],
            //Optional
            image: [''],
            description: ['', Validators.required]
        });
    }

    onSubmit() {
        if (this.bookForm.valid) {
            const updatedBook: Book = {
                id: 0,
                ...this.bookForm.value
            };
            this.bookService.updateBook(updatedBook);
            alert('Book updated successfully (if ISBN existed)!');
            this.router.navigate(['/']);
        }
    }
}
