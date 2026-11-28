import { AfterViewInit, ChangeDetectorRef, Component, OnDestroy } from '@angular/core';
import { MaterialModule } from '../shared/material.module';
import { Header } from './header/header';
import { Sidebar } from './sidebar/sidebar';
import { MediaMatcher } from '@angular/cdk/layout';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [MaterialModule, Header, Sidebar, RouterOutlet],
  selector: 'app-fulllayout',
  styleUrl: './fulllayout.scss',
  templateUrl: './fulllayout.html',
})
export class Fulllayout implements OnDestroy, AfterViewInit {
  mobileQuery: MediaQueryList;

  private _mobileQueryListener: () => void;

  constructor(
    changeDetectorRef: ChangeDetectorRef,
    media: MediaMatcher
  ) {
    this.mobileQuery = media.matchMedia('(min-width: 768px)');
    this._mobileQueryListener = () => changeDetectorRef.detectChanges();
    this.mobileQuery.addListener(this._mobileQueryListener);
  }

  ngOnDestroy(): void {
    this.mobileQuery.removeListener(this._mobileQueryListener);
  }
  ngAfterViewInit() { }
}
