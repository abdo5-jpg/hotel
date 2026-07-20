import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <div class="container">
        <div class="row">
          <div class="col-md-4">
            <h5>Hotel Haas</h5>
            <p>Experience luxury and comfort in the heart of the city. Our hotel offers world-class amenities and exceptional service.</p>
            <div class="social-icons mt-3">
              <a href="#"><i class="fab fa-facebook-f"></i></a>
              <a href="#"><i class="fab fa-twitter"></i></a>
              <a href="#"><i class="fab fa-instagram"></i></a>
              <a href="#"><i class="fab fa-linkedin-in"></i></a>
            </div>
          </div>
          <div class="col-md-4">
            <h5>Quick Links</h5>
            <ul class="list-unstyled">
              <li><a href="/">Home</a></li>
              <li><a href="/menu">Restaurant</a></li>
              <li><a href="/blog">Blog</a></li>
              <li><a href="/reservation">Reservations</a></li>
            </ul>
          </div>
          <div class="col-md-4">
            <h5>Contact Info</h5>
            <p><i class="fas fa-map-marker-alt"></i> 123 Luxury Avenue, City Center</p>
            <p><i class="fas fa-phone"></i> +1 (555) 123-4567</p>
            <p><i class="fas fa-envelope"></i> info&#64;hotelhaas.com</p>
            <p><i class="fas fa-clock"></i> 24/7 Reception</p>
          </div>
        </div>
        <hr class="mt-4">
        <div class="text-center">
          <p>&copy; 2025 Hotel Haas. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}