import { Component } from '@angular/core';
import { Menu } from '../../../menu/menu';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, Menu, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {}
