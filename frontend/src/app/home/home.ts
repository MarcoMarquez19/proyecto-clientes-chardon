import { Component } from '@angular/core';
import { Menu } from '../menu/menu';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Menu],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
