import {AfterViewInit, Component, ElementRef, signal, ViewChild} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {WebcamModule} from 'ngx-webcam'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WebcamModule],
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.css'
})
export class App implements AfterViewInit{
  protected readonly title = signal('alpha');

  @ViewChild('video') video!: ElementRef<HTMLVideoElement>;
  public snapshotDataUrl: string | null = null;

  private currentFacingMode: 'user' | 'environment' = 'user';
  private stream: MediaStream | null = null;

  async ngAfterViewInit() {
    await this.startCamera();
  }

  private async startCamera() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: this.currentFacingMode }
      });
      this.video.nativeElement.srcObject = this.stream;
      this.video.nativeElement.play();
    } catch (err) {
      console.error('Camera error:', err);
    }
  }

  toggleCamera() {
    this.currentFacingMode = this.currentFacingMode === 'user' ? 'environment' : 'user';
    this.startCamera();
  }

  takeSnapshot() {
    const canvas = document.createElement('canvas');
    const videoEl = this.video.nativeElement;
    canvas.width = videoEl.videoWidth;
    canvas.height = videoEl.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
    this.snapshotDataUrl = canvas.toDataURL('image/png');

    console.log(canvas)
  }
}

