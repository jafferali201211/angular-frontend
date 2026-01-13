import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { io } from 'socket.io-client';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <div>
      <h1>Real-Time Data</h1>
      <p>{{ realTimeMessage }}</p>
    </div>
  `,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-frontend');
  socket: any;
  realTimeMessage = '';

  ngOnInit() {
    this.socket = io('http://localhost:3000'); // Replace with your backend URL in production

    this.socket.on('realTimeData', (data: any) => {
      this.realTimeMessage = data.data;
    });
  }
}
