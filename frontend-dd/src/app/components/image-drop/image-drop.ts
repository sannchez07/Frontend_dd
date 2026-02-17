import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-drop',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './image-drop.html',
  styleUrl: './image-drop.css',
})
export class ImageDrop {
  isDragging = false;
  previewUrl: string | null = null;
  fileName: string | null = null;
  error: string | null = null;

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
    const file = event.dataTransfer?.files?.[0];
    this.handleFile(file);
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    this.handleFile(file);
    input.value = '';
  }

  private handleFile(file?: File) {
    this.error = null;
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.previewUrl = null;
      this.fileName = null;
      this.error = 'Solo se permiten archivos de imagen.';
      return;
    }

    this.fileName = file.name;

    const reader = new FileReader();
    reader.onload = () => (this.previewUrl = String(reader.result));
    reader.readAsDataURL(file);
  }

  clear() {
    this.previewUrl = null;
    this.fileName = null;
    this.error = null;
    this.isDragging = false;
  }
}