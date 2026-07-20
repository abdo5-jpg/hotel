import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Hero Section -->
    <section class="hero-section" style="background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080')">
      <div class="hero-content">
        <h1 class="hero-title font-playfair">Restaurant Menu</h1>
        <p class="hero-subtitle">Exquisite flavors crafted by our award-winning chefs</p>
      </div>
    </section>

    <!-- Menu Categories -->
    <section class="py-5">
      <div class="container">
        <div class="row justify-content-center mb-5">
          <div class="col-md-8 text-center">
            <nav class="nav nav-pills justify-content-center" id="menu-tabs">
              <button class="nav-link active btn btn-outline-gold me-2 mb-2" 
                      (click)="setActiveCategory('appetizers')" 
                      [class.active]="activeCategory === 'appetizers'">
                Appetizers
              </button>
              <button class="nav-link btn btn-outline-gold me-2 mb-2" 
                      (click)="setActiveCategory('mains')" 
                      [class.active]="activeCategory === 'mains'">
                Main Courses
              </button>
              <button class="nav-link btn btn-outline-gold me-2 mb-2" 
                      (click)="setActiveCategory('desserts')" 
                      [class.active]="activeCategory === 'desserts'">
                Desserts
              </button>
              <button class="nav-link btn btn-outline-gold me-2 mb-2" 
                      (click)="setActiveCategory('beverages')" 
                      [class.active]="activeCategory === 'beverages'">
                Beverages
              </button>
            </nav>
          </div>
        </div>

        <!-- Menu Items -->
        <div class="row">
          <div class="col-lg-8 mx-auto">
            <div *ngFor="let item of getActiveMenuItems()" class="card mb-4 card-hover">
              <div class="row g-0">
                <div class="col-md-4">
                  <img [src]="item.image" [alt]="item.name" class="img-fluid rounded-start h-100" style="object-fit: cover;">
                </div>
                <div class="col-md-8">
                  <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start">
                      <h5 class="card-title font-playfair">{{ item.name }}</h5>
                      <span class="badge bg-warning text-dark fs-6">\${{ item.price }}</span>
                    </div>
                    <p class="card-text">{{ item.description }}</p>
                    <div class="mt-3">
                      <span *ngFor="let ingredient of item.ingredients" class="badge bg-light text-dark me-1">
                        {{ ingredient }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Special Offers -->
    <section class="py-5 bg-light">
      <div class="container">
        <h2 class="section-title font-playfair">Special Offers</h2>
        <div class="row">
          <div class="col-md-6 mb-4">
            <div class="card card-hover">
              <img src="https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=600" 
                   class="card-img-top" alt="Happy Hour">
              <div class="card-body">
                <h5 class="card-title">Happy Hour</h5>
                <p class="card-text">Enjoy 50% off on selected cocktails and appetizers from 5 PM to 7 PM daily.</p>
                <div class="badge bg-success">Daily 5-7 PM</div>
              </div>
            </div>
          </div>
          <div class="col-md-6 mb-4">
            <div class="card card-hover">
              <img src="https://images.pexels.com/photos/1126728/pexels-photo-1126728.jpeg?auto=compress&cs=tinysrgb&w=600" 
                   class="card-img-top" alt="Weekend Brunch">
              <div class="card-body">
                <h5 class="card-title">Weekend Brunch</h5>
                <p class="card-text">Indulge in our unlimited brunch buffet with premium ingredients and fresh options.</p>
                <div class="badge bg-info">Weekends Only</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class MenuComponent implements OnInit {
  activeCategory = 'appetizers';

  menuItems = {
    appetizers: [
      {
        name: 'Truffle Arancini',
        description: 'Crispy risotto balls with truffle oil, parmesan, and fresh herbs',
        price: 18,
        image: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400',
        ingredients: ['Risotto', 'Truffle Oil', 'Parmesan', 'Herbs']
      },
      {
        name: 'Seared Scallops',
        description: 'Pan-seared scallops with cauliflower purée and crispy pancetta',
        price: 24,
        image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400',
        ingredients: ['Scallops', 'Cauliflower', 'Pancetta', 'Micro Greens']
      },
      {
        name: 'Burrata Caprese',
        description: 'Fresh burrata with heirloom tomatoes, basil, and balsamic reduction',
        price: 16,
        image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
        ingredients: ['Burrata', 'Heirloom Tomatoes', 'Basil', 'Balsamic']
      }
    ],
    mains: [
      {
        name: 'Wagyu Beef Tenderloin',
        description: 'Premium wagyu beef with roasted vegetables and red wine reduction',
        price: 65,
        image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=400',
        ingredients: ['Wagyu Beef', 'Seasonal Vegetables', 'Red Wine', 'Herbs']
      },
      {
        name: 'Pan-Seared Salmon',
        description: 'Atlantic salmon with quinoa pilaf and lemon butter sauce',
        price: 32,
        image: 'https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=400',
        ingredients: ['Atlantic Salmon', 'Quinoa', 'Lemon', 'Butter']
      },
      {
        name: 'Lobster Ravioli',
        description: 'House-made ravioli filled with lobster in a creamy tomato sauce',
        price: 42,
        image: 'https://images.pexels.com/photos/1640775/pexels-photo-1640775.jpeg?auto=compress&cs=tinysrgb&w=400',
        ingredients: ['Lobster', 'Fresh Pasta', 'Tomato', 'Cream']
      }
    ],
    desserts: [
      {
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with molten center and vanilla ice cream',
        price: 12,
        image: 'https://images.pexels.com/photos/1640773/pexels-photo-1640773.jpeg?auto=compress&cs=tinysrgb&w=400',
        ingredients: ['Dark Chocolate', 'Vanilla Ice Cream', 'Berries']
      },
      {
        name: 'Tiramisu',
        description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone',
        price: 10,
        image: 'https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=400',
        ingredients: ['Mascarpone', 'Coffee', 'Ladyfingers', 'Cocoa']
      },
      {
        name: 'Crème Brûlée',
        description: 'Vanilla custard with caramelized sugar and fresh berries',
        price: 11,
        image: 'https://images.pexels.com/photos/1640776/pexels-photo-1640776.jpeg?auto=compress&cs=tinysrgb&w=400',
        ingredients: ['Vanilla', 'Custard', 'Caramelized Sugar', 'Berries']
      }
    ],
    beverages: [
      {
        name: 'Signature Cocktail',
        description: 'House special with premium spirits and fresh ingredients',
        price: 15,
        image: 'https://images.pexels.com/photos/1640778/pexels-photo-1640778.jpeg?auto=compress&cs=tinysrgb&w=400',
        ingredients: ['Premium Spirits', 'Fresh Fruits', 'Herbs']
      },
      {
        name: 'Wine Selection',
        description: 'Curated selection of international wines',
        price: 12,
        image: 'https://images.pexels.com/photos/1640779/pexels-photo-1640779.jpeg?auto=compress&cs=tinysrgb&w=400',
        ingredients: ['International Wines', 'Vintage Selection']
      },
      {
        name: 'Craft Coffee',
        description: 'Freshly roasted single-origin coffee beans',
        price: 6,
        image: 'https://images.pexels.com/photos/1640780/pexels-photo-1640780.jpeg?auto=compress&cs=tinysrgb&w=400',
        ingredients: ['Single-Origin Beans', 'Artisan Roasted']
      }
    ]
  };

  ngOnInit() {}

  setActiveCategory(category: string) {
    this.activeCategory = category;
  }

  getActiveMenuItems() {
    return this.menuItems[this.activeCategory as keyof typeof this.menuItems];
  }
}