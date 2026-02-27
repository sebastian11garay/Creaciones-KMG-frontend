import { Component, inject, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { HttpAuth } from '../../../core/services/http-auth';
import { HttpCategory } from '../../../core/services/http-category';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
    selector: 'app-nav-bar',
    imports: [RouterLink, RouterLinkActive, AsyncPipe],
    templateUrl: './nav-bar.html',
    styleUrl: './nav-bar.css',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavBar {
    protected httpAuth = inject(HttpAuth);
    private httpCategory = inject(HttpCategory);

    // Categories signal
    protected categories = toSignal(this.httpCategory.getAllCategories(), { initialValue: [] });

    // Mobile menu state
    protected isMenuOpen = signal(false);

    toggleMenu() {
        this.isMenuOpen.set(!this.isMenuOpen());
    }

    closeMenu() {
        this.isMenuOpen.set(false);
    }

    onLogout() {
        this.httpAuth.logout();
    }
}
