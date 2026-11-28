import { Component } from '@angular/core';
import { MaterialModule } from '../../shared/material.module';

@Component({
  imports: [MaterialModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {}
