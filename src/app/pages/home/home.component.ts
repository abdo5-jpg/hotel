import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title font-playfair">Welcome to Hotel Haas</h1>
        <p class="hero-subtitle">Experience luxury, comfort, and exceptional service in the heart of the city</p>
        <div class="mt-4">
          <button class="btn btn-gold me-3" routerLink="/reservation">Book Now</button>
          <button class="btn btn-outline-gold">Explore More</button>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="py-5">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 fade-in">
            <h2 class="section-title font-playfair">About Hotel Haas</h2>
            <p class="lead">Discover the perfect blend of luxury and comfort at Hotel Haas, where every detail is crafted to provide an unforgettable experience.</p>
            <p>Our hotel features elegantly appointed rooms, world-class dining, and exceptional service that sets us apart. Whether you're traveling for business or leisure, we ensure your stay is nothing short of extraordinary.</p>
            <ul class="list-unstyled mt-4">
              <li><i class="fas fa-check text-success me-2"></i>Luxurious accommodations</li>
              <li><i class="fas fa-check text-success me-2"></i>Fine dining restaurant</li>
              <li><i class="fas fa-check text-success me-2"></i>24/7 concierge service</li>
              <li><i class="fas fa-check text-success me-2"></i>State-of-the-art facilities</li>
            </ul>
          </div>
          <div class="col-lg-6">
            <img src="https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800" 
                 alt="Hotel Lobby" class="img-fluid rounded shadow">
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="py-5 bg-light">
      <div class="container">
        <h2 class="section-title font-playfair">Our Services</h2>
        <div class="row">
          <div class="col-md-4 mb-4">
            <div class="card card-hover h-100">
              <div class="card-body text-center">
                <i class="fas fa-bed fa-3x text-primary mb-3"></i>
                <h5 class="card-title">Luxury Rooms</h5>
                <p class="card-text">Elegantly designed rooms with premium amenities and breathtaking city views.</p>
              </div>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="card card-hover h-100">
              <div class="card-body text-center">
                <i class="fas fa-utensils fa-3x text-primary mb-3"></i>
                <h5 class="card-title">Fine Dining</h5>
                <p class="card-text">Savor exquisite cuisine prepared by our award-winning chefs.</p>
              </div>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <div class="card card-hover h-100">
              <div class="card-body text-center">
                <i class="fas fa-spa fa-3x text-primary mb-3"></i>
                <h5 class="card-title">Spa & Wellness</h5>
                <p class="card-text">Relax and rejuvenate with our comprehensive spa and wellness services.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Gallery Section -->
    <section class="py-5">
      <div class="container">
        <h2 class="section-title font-playfair">Gallery</h2>
        <div class="row">
          <div class="col-md-4 mb-4" *ngFor="let image of galleryImages">
            <div class="position-relative overflow-hidden">
              <img [src]="image.url" [alt]="image.alt" class="img-fluid w-100" style="height: 300px; object-fit: cover;">
              <div class="overlay d-flex align-items-center justify-content-center">
                <h5 class="text-white">{{ image.title }}</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-5 parallax" style="background-image: url('https://images.pexels.com/photos/161758/governor-general-hotel-havana-cuba-161758.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080')">
      <div class="container text-center text-white">
        <h2 class="font-playfair mb-4">Ready to Experience Luxury?</h2>
        <p class="lead mb-4">Book your stay today and discover why Hotel Haas is the preferred choice for discerning travelers.</p>
        <button class="btn btn-gold btn-lg" routerLink="/reservation">Make a Reservation</button>
      </div>
    </section>
  `
})
export class HomeComponent implements OnInit {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  galleryImages = [
    { url: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Hotel Room', title: 'Luxury Suite' },
    { url: 'https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Restaurant', title: 'Fine Dining' },
    { url: 'https://images.pexels.com/photos/3201921/pexels-photo-3201921.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Spa', title: 'Wellness Center' },
    { url: 'https://images.pexels.com/photos/2034335/pexels-photo-2034335.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Pool', title: 'Infinity Pool' },
    { url: 'https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Lobby', title: 'Grand Lobby' },
    { url: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=600', alt: 'Bar', title: 'Rooftop Bar' }
  ];

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initializeAnimations();
    }
  }

  private initializeAnimations() {
    // Fade in animation on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
      observer.observe(el);
    });
  }
}