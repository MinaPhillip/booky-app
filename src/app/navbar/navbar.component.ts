import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

    isAdmin$: Observable<boolean>;
    isLoggedIn$: Observable<boolean>;

    constructor(private authService: AuthService) {
        this.isAdmin$ = this.authService.isAdmin$;
        this.isLoggedIn$ = this.authService.isLoggedIn$;
    }

    logout() {
        this.authService.logout();
    }

}
