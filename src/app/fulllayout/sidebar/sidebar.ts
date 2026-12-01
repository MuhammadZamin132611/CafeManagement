import { MediaMatcher } from '@angular/cdk/layout';
import { ChangeDetectorRef, Component, DestroyRef, inject } from '@angular/core';
import { MenuItems } from '../../shared/menu-items';
import { jwtDecode } from 'jwt-decode';
import { MaterialModule } from '../../shared/material.module';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [MaterialModule, RouterLink, RouterLinkActive],
  selector: 'app-sidebar',
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
  providers: [MenuItems]
})
export class Sidebar {
  private changeDetectorRef = inject(ChangeDetectorRef);
  private media = inject(MediaMatcher);
  private destroyRef = inject(DestroyRef);
  public menuItems = inject(MenuItems);

  userRole: any;
  token: any = localStorage.getItem('token');
  tokenPayload: any;

  mobileQuery: MediaQueryList;
  private _mobileQueryListener: () => void;

  constructor() {

    this.tokenPayload = jwtDecode(this.token);
    this.userRole = this.tokenPayload?.role;


    this.mobileQuery = this.media.matchMedia('(min-width: 768px)');
    this._mobileQueryListener = () => this.changeDetectorRef.markForCheck();
    this.mobileQuery.addEventListener('change', this._mobileQueryListener);

    this.destroyRef.onDestroy(() => {
      this.mobileQuery.removeEventListener('change', this._mobileQueryListener);
    });
  }
}