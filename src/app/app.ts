import { Component } from '@angular/core';
import { ImageDrop } from './components/image-drop/image-drop';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ImageDrop],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}