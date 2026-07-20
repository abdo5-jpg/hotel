import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <!-- Hero Section -->
    <section class="hero-section" style="background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080')">
      <div class="hero-content">
        <h1 class="hero-title font-playfair">Make a Reservation</h1>
        <p class="hero-subtitle">Book your perfect stay at Hotel Haas</p>
      </div>
    </section>

    <!-- Reservation Form -->
    <section class="py-5">
      <div class="container">
        <div class="row">
          <div class="col-lg-8 mx-auto">
            <div class="card shadow-lg">
              <div class="card-body p-5">
                <h3 class="font-playfair mb-4 text-center">Book Your Stay</h3>
                
                <form [formGroup]="reservationForm" (ngSubmit)="onSubmit()">
                  <!-- Personal Information -->
                  <div class="row mb-4">
                    <div class="col-md-6">
                      <label class="form-label">First Name *</label>
                      <input type="text" class="form-control" formControlName="firstName" 
                             [class.is-invalid]="reservationForm.get('firstName')?.invalid && reservationForm.get('firstName')?.touched">
                      <div class="invalid-feedback">First name is required</div>
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">Last Name *</label>
                      <input type="text" class="form-control" formControlName="lastName"
                             [class.is-invalid]="reservationForm.get('lastName')?.invalid && reservationForm.get('lastName')?.touched">
                      <div class="invalid-feedback">Last name is required</div>
                    </div>
                  </div>

                  <div class="row mb-4">
                    <div class="col-md-6">
                      <label class="form-label">Email *</label>
                      <input type="email" class="form-control" formControlName="email"
                             [class.is-invalid]="reservationForm.get('email')?.invalid && reservationForm.get('email')?.touched">
                      <div class="invalid-feedback">Please enter a valid email</div>
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">Phone Number *</label>
                      <input type="tel" class="form-control" formControlName="phone"
                             [class.is-invalid]="reservationForm.get('phone')?.invalid && reservationForm.get('phone')?.touched">
                      <div class="invalid-feedback">Phone number is required</div>
                    </div>
                  </div>

                  <!-- Reservation Details -->
                  <div class="row mb-4">
                    <div class="col-md-6">
                      <label class="form-label">Check-in Date *</label>
                      <input type="date" class="form-control" formControlName="checkIn"
                             [class.is-invalid]="reservationForm.get('checkIn')?.invalid && reservationForm.get('checkIn')?.touched">
                      <div class="invalid-feedback">Check-in date is required</div>
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">Check-out Date *</label>
                      <input type="date" class="form-control" formControlName="checkOut"
                             [class.is-invalid]="reservationForm.get('checkOut')?.invalid && reservationForm.get('checkOut')?.touched">
                      <div class="invalid-feedback">Check-out date is required</div>
                    </div>
                  </div>

                  <div class="row mb-4">
                    <div class="col-md-6">
                      <label class="form-label">Room Type *</label>
                      <select class="form-select" formControlName="roomType"
                              [class.is-invalid]="reservationForm.get('roomType')?.invalid && reservationForm.get('roomType')?.touched">
                        <option value="">Select Room Type</option>
                        <option *ngFor="let room of roomTypes" [value]="room.type">
                          {{ room.name }} - \${{ room.price }}/night
                        </option>
                      </select>
                      <div class="invalid-feedback">Please select a room type</div>
                    </div>
                    <div class="col-md-6">
                      <label class="form-label">Number of Guests *</label>
                      <select class="form-select" formControlName="guests"
                              [class.is-invalid]="reservationForm.get('guests')?.invalid && reservationForm.get('guests')?.touched">
                        <option value="">Select Guests</option>
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="5">5+ Guests</option>
                      </select>
                      <div class="invalid-feedback">Please select number of guests</div>
                    </div>
                  </div>

                  <!-- Special Requests -->
                  <div class="mb-4">
                    <label class="form-label">Special Requests</label>
                    <textarea class="form-control" rows="3" formControlName="specialRequests"
                              placeholder="Any special requests or preferences..."></textarea>
                  </div>

                  <!-- Add-ons -->
                  <div class="mb-4">
                    <label class="form-label">Add-ons</label>
                    <div class="row">
                      <div class="col-md-6" *ngFor="let addon of addOns">
                        <div class="form-check">
                          <input class="form-check-input" type="checkbox" [id]="addon.id" [value]="addon.id"
                                 (change)="toggleAddon(addon.id)">
                          <label class="form-check-label" [for]="addon.id">
                            {{ addon.name }} (+\${{ addon.price }})
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Total Cost -->
                  <div class="card bg-light mb-4" *ngIf="totalCost > 0">
                    <div class="card-body">
                      <h5 class="card-title">Reservation Summary</h5>
                      <div class="d-flex justify-content-between">
                        <span>Room Cost ({{ numberOfNights }} nights):</span>
                        <span>\${{ roomCost }}</span>
                      </div>
                      <div class="d-flex justify-content-between" *ngIf="addonsCost > 0">
                        <span>Add-ons:</span>
                        <span>\${{ addonsCost }}</span>
                      </div>
                      <hr>
                      <div class="d-flex justify-content-between">
                        <strong>Total Cost:</strong>
                        <strong>\${{ totalCost }}</strong>
                      </div>
                    </div>
                  </div>

                  <!-- Loading State -->
                  <div class="loading" *ngIf="isSubmitting">
                    <div class="spinner"></div>
                    <p>Processing your reservation...</p>
                  </div>

                  <!-- Success Message -->
                  <div class="alert alert-success" *ngIf="showSuccess">
                    <i class="fas fa-check-circle"></i>
                    <strong>Success!</strong> Your reservation has been confirmed. Check your email for details.
                  </div>

                  <!-- Submit Button -->
                  <div class="text-center">
                    <button type="submit" class="btn btn-gold btn-lg" 
                            [disabled]="reservationForm.invalid || isSubmitting">
                      {{ isSubmitting ? 'Processing...' : 'Book Now' }}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Information -->
    <section class="py-5 bg-light">
      <div class="container">
        <div class="row">
          <div class="col-md-8 mx-auto text-center">
            <h3 class="font-playfair mb-4">Need Help with Your Reservation?</h3>
            <p class="lead mb-4">Our reservation specialists are available 24/7 to assist you</p>
            <div class="row">
              <div class="col-md-4 mb-3">
                <i class="fas fa-phone fa-2x text-primary mb-3"></i>
                <h5>Call Us</h5>
                <p>+1 (555) 123-4567</p>
              </div>
              <div class="col-md-4 mb-3">
                <i class="fas fa-envelope fa-2x text-primary mb-3"></i>
                <h5>Email Us</h5>
                <p>reservations&#64;hotelhaas.com</p>
              </div>
              <div class="col-md-4 mb-3">
                <i class="fas fa-comments fa-2x text-primary mb-3"></i>
                <h5>Live Chat</h5>
                <p>Available 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class ReservationComponent implements OnInit {
  reservationForm: FormGroup;
  isSubmitting = false;
  showSuccess = false;
  selectedAddons: string[] = [];

  roomTypes = [
    { type: 'standard', name: 'Standard Room', price: 199 },
    { type: 'deluxe', name: 'Deluxe Room', price: 299 },
    { type: 'suite', name: 'Executive Suite', price: 499 },
    { type: 'penthouse', name: 'Penthouse Suite', price: 799 }
  ];

  addOns = [
    { id: 'breakfast', name: 'Breakfast Package', price: 35 },
    { id: 'parking', name: 'Valet Parking', price: 25 },
    { id: 'spa', name: 'Spa Package', price: 150 },
    { id: 'airport', name: 'Airport Transfer', price: 50 }
  ];

  constructor(private fb: FormBuilder) {
    this.reservationForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      checkIn: ['', Validators.required],
      checkOut: ['', Validators.required],
      roomType: ['', Validators.required],
      guests: ['', Validators.required],
      specialRequests: ['']
    });
  }

  ngOnInit() {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    document.querySelector('input[type="date"]')?.setAttribute('min', today);
  }

  toggleAddon(addonId: string) {
    const index = this.selectedAddons.indexOf(addonId);
    if (index > -1) {
      this.selectedAddons.splice(index, 1);
    } else {
      this.selectedAddons.push(addonId);
    }
  }

  get numberOfNights(): number {
    const checkIn = new Date(this.reservationForm.get('checkIn')?.value);
    const checkOut = new Date(this.reservationForm.get('checkOut')?.value);
    const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  get roomCost(): number {
    const roomType = this.reservationForm.get('roomType')?.value;
    const room = this.roomTypes.find(r => r.type === roomType);
    return room ? room.price * this.numberOfNights : 0;
  }

  get addonsCost(): number {
    return this.selectedAddons.reduce((total, addonId) => {
      const addon = this.addOns.find(a => a.id === addonId);
      return total + (addon ? addon.price : 0);
    }, 0);
  }

  get totalCost(): number {
    return this.roomCost + this.addonsCost;
  }

  onSubmit() {
    if (this.reservationForm.valid) {
      this.isSubmitting = true;
      
      // Simulate API call
      setTimeout(() => {
        this.isSubmitting = false;
        this.showSuccess = true;
        this.reservationForm.reset();
        this.selectedAddons = [];
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          this.showSuccess = false;
        }, 5000);
      }, 2000);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.reservationForm.controls).forEach(key => {
        this.reservationForm.get(key)?.markAsTouched();
      });
    }
  }
}