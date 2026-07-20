import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Hero Section -->
    <section class="hero-section" style="background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080')">
      <div class="hero-content">
        <h1 class="hero-title font-playfair">Hotel Blog</h1>
        <p class="hero-subtitle">Stories, tips, and insights from Hotel Haas</p>
      </div>
    </section>

    <!-- Blog Posts -->
    <section class="py-5">
      <div class="container">
        <div class="row">
          <!-- Featured Post -->
          <div class="col-lg-8 mb-5">
            <div class="card card-hover">
              <img src="https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800" 
                   class="card-img-top" alt="Featured Post">
              <div class="card-body">
                <div class="d-flex justify-content-between align-items-center mb-3">
                  <span class="badge bg-primary">Featured</span>
                  <small class="text-muted">{{ featuredPost.date }}</small>
                </div>
                <h2 class="card-title font-playfair">{{ featuredPost.title }}</h2>
                <p class="card-text">{{ featuredPost.excerpt }}</p>
                <div class="d-flex align-items-center">
                  <img [src]="featuredPost.author.avatar" [alt]="featuredPost.author.name" 
                       class="rounded-circle me-3" width="40" height="40">
                  <div>
                    <small class="text-muted">By {{ featuredPost.author.name }}</small>
                    <br>
                    <small class="text-muted">{{ featuredPost.readTime }} min read</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="col-lg-4">
            <div class="card">
              <div class="card-body">
                <h5 class="card-title">Categories</h5>
                <ul class="list-unstyled">
                  <li *ngFor="let category of categories" class="mb-2">
                    <a href="#" class="text-decoration-none">{{ category.name }} ({{ category.count }})</a>
                  </li>
                </ul>
              </div>
            </div>

            <div class="card mt-4">
              <div class="card-body">
                <h5 class="card-title">Recent Posts</h5>
                <div *ngFor="let post of recentPosts" class="d-flex mb-3">
                  <img [src]="post.image" [alt]="post.title" class="rounded me-3" width="60" height="60" style="object-fit: cover;">
                  <div>
                    <h6 class="mb-1">{{ post.title }}</h6>
                    <small class="text-muted">{{ post.date }}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Blog Posts Grid -->
        <div class="row mt-5">
          <div class="col-md-6 col-lg-4 mb-4" *ngFor="let post of blogPosts">
            <div class="card card-hover h-100">
              <img [src]="post.image" class="card-img-top" [alt]="post.title" style="height: 200px; object-fit: cover;">
              <div class="card-body d-flex flex-column">
                <div class="d-flex justify-content-between align-items-center mb-3">
                  <span class="badge bg-secondary">{{ post.category }}</span>
                  <small class="text-muted">{{ post.date }}</small>
                </div>
                <h5 class="card-title font-playfair">{{ post.title }}</h5>
                <p class="card-text flex-grow-1">{{ post.excerpt }}</p>
                <div class="d-flex align-items-center mt-auto">
                  <img [src]="post.author.avatar" [alt]="post.author.name" 
                       class="rounded-circle me-2" width="30" height="30">
                  <small class="text-muted">{{ post.author.name }}</small>
                  <small class="text-muted ms-auto">{{ post.readTime }} min</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Newsletter Signup -->
        <div class="row mt-5">
          <div class="col-md-8 mx-auto">
            <div class="card bg-light">
              <div class="card-body text-center">
                <h4 class="font-playfair mb-3">Subscribe to Our Newsletter</h4>
                <p class="text-muted mb-4">Get the latest updates, travel tips, and exclusive offers delivered to your inbox.</p>
                <form class="row g-3 justify-content-center">
                  <div class="col-auto">
                    <input type="email" class="form-control" placeholder="Enter your email" style="width: 300px;">
                  </div>
                  <div class="col-auto">
                    <button type="submit" class="btn btn-gold">Subscribe</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class BlogComponent implements OnInit {
  featuredPost = {
    title: 'The Art of Hospitality: Creating Unforgettable Experiences',
    excerpt: 'Discover how Hotel Haas combines luxury, comfort, and personalized service to create memories that last a lifetime. From the moment you step into our lobby to the final farewell, every detail is crafted with care.',
    date: 'January 15, 2025',
    author: {
      name: 'Sarah Johnson',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100'
    },
    readTime: 8
  };

  blogPosts = [
    {
      title: 'Top 10 Local Attractions Near Hotel Haas',
      excerpt: 'Explore the best attractions, restaurants, and hidden gems within walking distance of our hotel.',
      category: 'Travel Tips',
      date: 'January 12, 2025',
      image: 'https://images.pexels.com/photos/2373201/pexels-photo-2373201.jpeg?auto=compress&cs=tinysrgb&w=400',
      author: {
        name: 'Michael Chen',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100'
      },
      readTime: 6
    },
    {
      title: 'Behind the Scenes: Our Chef\'s Culinary Journey',
      excerpt: 'Meet our executive chef and learn about the inspiration behind our award-winning restaurant menu.',
      category: 'Culinary',
      date: 'January 10, 2025',
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=400',
      author: {
        name: 'Chef Maria Rodriguez',
        avatar: 'https://images.pexels.com/photos/1468379/pexels-photo-1468379.jpeg?auto=compress&cs=tinysrgb&w=100&h=100'
      },
      readTime: 5
    },
    {
      title: 'Sustainable Luxury: Our Environmental Initiatives',
      excerpt: 'Learn about Hotel Haas\'s commitment to sustainability and how we\'re reducing our environmental impact.',
      category: 'Sustainability',
      date: 'January 8, 2025',
      image: 'https://images.pexels.com/photos/3201921/pexels-photo-3201921.jpeg?auto=compress&cs=tinysrgb&w=400',
      author: {
        name: 'Emma Thompson',
        avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=100&h=100'
      },
      readTime: 7
    },
    {
      title: 'The Perfect Business Trip: Amenities for Corporate Travelers',
      excerpt: 'Discover why Hotel Haas is the preferred choice for business travelers and corporate events.',
      category: 'Business',
      date: 'January 5, 2025',
      image: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=400',
      author: {
        name: 'David Wilson',
        avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100'
      },
      readTime: 4
    },
    {
      title: 'Wellness Retreat: Spa Services and Relaxation',
      excerpt: 'Unwind and rejuvenate with our comprehensive spa services and wellness programs.',
      category: 'Wellness',
      date: 'January 3, 2025',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400',
      author: {
        name: 'Lisa Anderson',
        avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=100&h=100'
      },
      readTime: 6
    },
    {
      title: 'Celebrating Special Occasions at Hotel Haas',
      excerpt: 'From intimate dinners to grand celebrations, discover how we make every occasion memorable.',
      category: 'Events',
      date: 'December 30, 2024',
      image: 'https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=400',
      author: {
        name: 'Robert Martinez',
        avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100'
      },
      readTime: 5
    }
  ];

  categories = [
    { name: 'Travel Tips', count: 12 },
    { name: 'Culinary', count: 8 },
    { name: 'Wellness', count: 6 },
    { name: 'Events', count: 10 },
    { name: 'Business', count: 5 },
    { name: 'Sustainability', count: 4 }
  ];

  recentPosts = [
    {
      title: 'Winter Getaway Packages',
      date: 'January 14, 2025',
      image: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=100&h=100'
    },
    {
      title: 'New Year, New Menu',
      date: 'January 11, 2025',
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=100&h=100'
    },
    {
      title: 'Holiday Celebration Recap',
      date: 'January 9, 2025',
      image: 'https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=100&h=100'
    }
  ];

  ngOnInit() {}
}