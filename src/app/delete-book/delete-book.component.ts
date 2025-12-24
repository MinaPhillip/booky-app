import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BookService } from '../book.service';

@Component({
    selector: 'app-delete-book',
    standalone: true,
    imports: [CommonModule, RouterModule, ReactiveFormsModule],
    templateUrl: './delete-book.component.html',
    styleUrls: ['./delete-book.component.css']
})
export class DeleteBookComponent {
    deleteForm: FormGroup;

    constructor(private fb: FormBuilder, private bookService: BookService, private router: Router) {
        this.deleteForm = this.fb.group({
            isbn: ['', Validators.required]
        });
    }

    onSubmit() {
        if (this.deleteForm.valid) {
            this.bookService.deleteBook(this.deleteForm.value.isbn);
            alert('Book deleted successfully (if ISBN existed)!');
            this.router.navigate(['/']);
        }
    }
}
