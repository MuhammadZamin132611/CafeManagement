import { Component } from '@angular/core';
import { MaterialModule } from '../shared/material.module';
import { BestSeller } from '../best-seller/best-seller';

@Component({
  imports: [MaterialModule, BestSeller],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}
