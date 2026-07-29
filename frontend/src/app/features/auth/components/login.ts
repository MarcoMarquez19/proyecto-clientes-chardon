import { Component } from '@angular/core';
import { Menu } from '../../../menu/menu';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,Menu, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {}
