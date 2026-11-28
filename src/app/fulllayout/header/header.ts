import { Component } from '@angular/core';
import { MaterialModule } from '../../shared/material.module';

@Component({
  imports: [MaterialModule],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {}
