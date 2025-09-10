<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Rima Chérik - Digital Marketing & Communication</title>
    <link rel="icon" type="image/x-icon" href="/static/favicon.ico" />
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js"></script>
    <script src="https://unpkg.com/feather-icons"></script>
    <style>
      .hero-bg {
        background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
      }
      .service-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1),
          0 10px 10px -5px rgba(0, 0, 0, 0.04);
      }
      .lang-switch {
        transition: all 0.3s ease;
      }
      .lang-switch:hover {
        transform: scale(1.05);
      }
    </style>
  </head>
  <img src="/1723196891557.jfif" width="100%" height="15px" />
  <body class="font-sans antialiased text-gray-800">
    <!-- Language Switch -->
    <div class="fixed top-4 right-4 z-50 flex space-x-2">
      <a
        href="index.html"
        class="lang-switch bg-gray-200 text-gray-700 px-3 py-1 rounded-full shadow-md"
        >FR</a
      >
      <a
        href="en.html"
        class="lang-switch bg-blue-600 text-white px-3 py-1 rounded-full shadow-md"
        >EN</a
      >
    </div>

    <!-- Navigation -->
    <nav class="bg-white shadow-md fixed w-full z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <a href="#" class="text-xl font-bold text-blue-600">Rima Chérik</a>
            <img
              src="/5cb88614-4450-4b8f-9e45-d407dd640aa8.jpg"
              width="40"
              height="35"
              padding="20px"
            />
          </div>
          <div class="hidden md:flex items-center space-x-8">
            <a
              href="#services"
              class="text-gray-700 hover:text-blue-600 transition"
              >Services</a
            >
            <a
              href="#about"
              class="text-gray-700 hover:text-blue-600 transition"
              >About</a
            >
            <a
              href="#contact"
              class="text-gray-700 hover:text-blue-600 transition"
              >Contact</a
            >
          </div>
          <div class="md:hidden flex items-center">
            <button id="menu-btn" class="text-gray-700">
              <i data-feather="menu"></i>
            </button>
          </div>
        </div>
      </div>
      <!-- Mobile menu -->
      <div
        id="mobile-menu"
        class="hidden md:hidden bg-white py-2 px-4 shadow-lg"
      >
        <a href="#services" class="block py-2 text-gray-700 hover:text-blue-600"
          >Services</a
        >
        <a href="#about" class="block py-2 text-gray-700 hover:text-blue-600"
          >About</a
        >
        <a href="#contact" class="block py-2 text-gray-700 hover:text-blue-600"
          >Contact</a
        >
      </div>
    </nav>

    <!-- Hero Section -->
    <header class="hero-bg text-white pt-24 pb-16 md:pt-32 md:pb-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="md:flex items-center">
          <div class="md:w-1/2 mb-8 md:mb-0" data-aos="fade-right">
            <h1 class="text-4xl md:text-5xl font-bold mb-4">Rima Chérik</h1>
            <h2 class="text-2xl md:text-3xl font-semibold mb-6">
              Digital Marketing & Communication
            </h2>
            <p class="text-lg mb-8">
              Custom digital strategies to boost your online presence and grow
              your business.
            </p>
            <a
              href="#contact"
              class="bg-white text-blue-600 px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition duration-300 inline-block"
              >Contact me</a
            >
          </div>
          <div class="md:w-1/2 flex justify-center" data-aos="fade-left">
            <div class="relative">
              <img
                src="http://static.photos/people/640x360/10"
                alt="Rima Chérik"
                class="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover border-4 border-white shadow-xl"
              />
              <div
                class="absolute -bottom-4 -right-4 bg-blue-500 text-white px-4 py-2 rounded-full shadow-lg"
              >
                <i data-feather="award" class="inline mr-2"></i> Expert
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Banner Section -->
    <div class="bg-gray-100 py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-wrap justify-center items-center gap-4 md:gap-8">
          <div class="flex items-center">
            <i data-feather="globe" class="text-blue-600 mr-2"></i>
            <span>Digital Transformation</span>
          </div>
          <div class="flex items-center">
            <i data-feather="cpu" class="text-blue-600 mr-2"></i>
            <span>Generative AI</span>
          </div>
          <div class="flex items-center">
            <i data-feather="search" class="text-blue-600 mr-2"></i>
            <span>SEO/SEA</span>
          </div>
          <div class="flex items-center">
            <i data-feather="dollar-sign" class="text-blue-600 mr-2"></i>
            <span>E-Business</span>
          </div>
          <div class="flex items-center">
            <i data-feather="message-square" class="text-blue-600 mr-2"></i>
            <span>Communication</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Services Section -->
    <section id="services" class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-center mb-12" data-aos="fade-up">
          My Services
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Service 1 -->
          <div
            class="service-card bg-gray-50 p-6 rounded-lg shadow-md transition duration-300"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div class="text-blue-600 mb-4">
              <i data-feather="search" class="w-10 h-10"></i>
            </div>
            <h3 class="text-xl font-semibold mb-3">SEO & SEA</h3>
            <p class="text-gray-600">
              Search engine optimization and online advertising to maximize your
              digital visibility.
            </p>
          </div>

          <!-- Service 2 -->
          <div
            class="service-card bg-gray-50 p-6 rounded-lg shadow-md transition duration-300"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div class="text-blue-600 mb-4">
              <i data-feather="user" class="w-10 h-10"></i>
            </div>
            <h3 class="text-xl font-semibold mb-3">Personal Branding</h3>
            <p class="text-gray-600">
              Building and managing your professional image to stand out in your
              industry.
            </p>
          </div>

          <!-- Service 3 -->
          <div
            class="service-card bg-gray-50 p-6 rounded-lg shadow-md transition duration-300"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div class="text-blue-600 mb-4">
              <i data-feather="instagram" class="w-10 h-10"></i>
            </div>
            <h3 class="text-xl font-semibold mb-3">Social Media Management</h3>
            <p class="text-gray-600">
              Strategy and content creation for your social platforms to engage
              your audience.
            </p>
          </div>

          <!-- Service 4 -->
          <div
            class="service-card bg-gray-50 p-6 rounded-lg shadow-md transition duration-300"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div class="text-blue-600 mb-4">
              <i data-feather="image" class="w-10 h-10"></i>
            </div>
            <h3 class="text-xl font-semibold mb-3">Visual Content Creation</h3>
            <p class="text-gray-600">
              Impactful visual content consistent with your brand identity.
            </p>
          </div>

          <!-- Service 5 -->
          <div
            class="service-card bg-gray-50 p-6 rounded-lg shadow-md transition duration-300"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div class="text-blue-600 mb-4">
              <i data-feather="edit" class="w-10 h-10"></i>
            </div>
            <h3 class="text-xl font-semibold mb-3">Editorial Strategy</h3>
            <p class="text-gray-600">
              Planning and creating relevant content for your target audience.
            </p>
          </div>

          <!-- Service 6 -->
          <div
            class="service-card bg-gray-50 p-6 rounded-lg shadow-md transition duration-300"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div class="text-blue-600 mb-4">
              <i data-feather="target" class="w-10 h-10"></i>
            </div>
            <h3 class="text-xl font-semibold mb-3">Communication Strategy</h3>
            <p class="text-gray-600">
              Custom communication plans to achieve your business goals.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="md:flex items-center">
          <div
            class="md:w-1/3 mb-8 md:mb-0 flex justify-center"
            data-aos="fade-right"
          >
            <img
              src="http://static.photos/office/640x360/15"
              alt="Rima Chérik at work"
              class="rounded-lg shadow-xl w-full max-w-md"
            />
          </div>
          <div class="md:w-2/3 md:pl-12" data-aos="fade-left">
            <h2 class="text-3xl font-bold mb-6">About Me</h2>
            <p class="text-lg mb-4">
              My name is Rima Chérik, a digital marketing and communication
              expert based in Paris. With several years of experience, I help
              businesses with their digital transformation and online presence
              development.
            </p>
            <p class="text-lg mb-6">
              My mission: to help you achieve your business goals through custom
              digital strategies combining technical expertise and creativity.
            </p>
            <div class="flex flex-wrap gap-4">
              <a
                href="https://linkedin.com/in/rima-cherik"
                target="_blank"
                class="flex items-center bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition"
              >
                <i data-feather="linkedin" class="mr-2"></i> LinkedIn
              </a>
              <a
                href="#contact"
                class="flex items-center bg-white text-blue-600 border border-blue-600 px-4 py-2 rounded-full hover:bg-gray-100 transition"
              >
                <i data-feather="mail" class="mr-2"></i> Contact me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-center mb-12" data-aos="fade-up">
          Testimonials
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Testimonial 1 -->
          <div
            class="bg-gray-50 p-6 rounded-lg shadow-md"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div class="flex items-center mb-4">
              <img
                src="http://static.photos/people/200x200/1"
                alt="Client"
                class="w-12 h-12 rounded-full mr-4"
              />
              <div>
                <h4 class="font-semibold">John Smith</h4>
                <p class="text-gray-600 text-sm">CEO, Company XYZ</p>
              </div>
            </div>
            <p class="text-gray-700">
              "Rima transformed our online presence. Our SEO results increased
              by 300% in just 6 months."
            </p>
            <div class="flex mt-3 text-yellow-400">
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
            </div>
          </div>

          <!-- Testimonial 2 -->
          <div
            class="bg-gray-50 p-6 rounded-lg shadow-md"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div class="flex items-center mb-4">
              <img
                src="http://static.photos/people/200x200/2"
                alt="Client"
                class="w-12 h-12 rounded-full mr-4"
              />
              <div>
                <h4 class="font-semibold">Mary Johnson</h4>
                <p class="text-gray-600 text-sm">
                  Marketing Director, ABC Corp
                </p>
              </div>
            </div>
            <p class="text-gray-700">
              "The social media strategy developed by Rima significantly
              increased our customer engagement."
            </p>
            <div class="flex mt-3 text-yellow-400">
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
            </div>
          </div>

          <!-- Testimonial 3 -->
          <div
            class="bg-gray-50 p-6 rounded-lg shadow-md"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div class="flex items-center mb-4">
              <img
                src="http://static.photos/people/200x200/3"
                alt="Client"
                class="w-12 h-12 rounded-full mr-4"
              />
              <div>
                <h4 class="font-semibold">Thomas Roy</h4>
                <p class="text-gray-600 text-sm">Founder, Startup 123</p>
              </div>
            </div>
            <p class="text-gray-700">
              "The personal branding work by Rima helped me position myself as
              an expert in my field."
            </p>
            <div class="flex mt-3 text-yellow-400">
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
              <i data-feather="star" class="w-4 h-4 fill-current"></i>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-white rounded-xl shadow-lg overflow-hidden">
          <div class="md:flex">
            <div class="md:w-1/2 bg-blue-600 text-white p-8 md:p-12">
              <h2 class="text-3xl font-bold mb-6" data-aos="fade-right">
                Contact Me
              </h2>
              <div class="space-y-6">
                <div
                  class="flex items-start"
                  data-aos="fade-right"
                  data-aos-delay="100"
                >
                  <i data-feather="mail" class="mr-4 mt-1"></i>
                  <div>
                    <h4 class="font-semibold">Email</h4>
                    <p>rimacherik@gmail.com</p>
                  </div>
                </div>
                <div
                  class="flex items-start"
                  data-aos="fade-right"
                  data-aos-delay="200"
                >
                  <i data-feather="linkedin" class="mr-4 mt-1"></i>
                  <div>
                    <h4 class="font-semibold">LinkedIn</h4>
                    <p>linkedin.com/in/rima-cherik</p>
                  </div>
                </div>
                <div
                  class="flex items-start"
                  data-aos="fade-right"
                  data-aos-delay="300"
                >
                  <i data-feather="phone" class="mr-4 mt-1"></i>
                  <div>
                    <h4 class="font-semibold">Phone</h4>
                    <p>+33 X XX XX XX XX</p>
                  </div>
                </div>
                <div
                  class="flex items-start"
                  data-aos="fade-right"
                  data-aos-delay="400"
                >
                  <i data-feather="map-pin" class="mr-4 mt-1"></i>
                  <div>
                    <h4 class="font-semibold">Location</h4>
                    <p>Paris, France</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="md:w-1/2 p-8 md:p-12">
              <form class="space-y-6">
                <div data-aos="fade-left" data-aos-delay="100">
                  <label for="name" class="block text-gray-700 mb-2"
                    >Full Name</label
                  >
                  <input
                    type="text"
                    id="name"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>
                <div data-aos="fade-left" data-aos-delay="200">
                  <label for="email" class="block text-gray-700 mb-2"
                    >Email</label
                  >
                  <input
                    type="email"
                    id="email"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>
                <div data-aos="fade-left" data-aos-delay="300">
                  <label for="subject" class="block text-gray-700 mb-2"
                    >Subject</label
                  >
                  <input
                    type="text"
                    id="subject"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>
                <div data-aos="fade-left" data-aos-delay="400">
                  <label for="message" class="block text-gray-700 mb-2"
                    >Message</label
                  >
                  <textarea
                    id="message"
                    rows="4"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  class="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition duration-300 w-full"
                  data-aos="fade-left"
                  data-aos-delay="500"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="md:flex md:justify-between">
          <div class="mb-6 md:mb-0">
            <h3 class="text-xl font-bold">Rima Chérik</h3>
            <p class="mt-2 text-gray-400">Digital Marketing & Communication</p>
          </div>
          <div class="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h4 class="text-sm font-semibold uppercase tracking-wider mb-4">
                Navigation
              </h4>
              <ul class="space-y-2">
                <li>
                  <a
                    href="#services"
                    class="text-gray-400 hover:text-white transition"
                    >Services</a
                  >
                </li>
                <li>
                  <a
                    href="#about"
                    class="text-gray-400 hover:text-white transition"
                    >About</a
                  >
                </li>
                <li>
                  <a
                    href="#contact"
                    class="text-gray-400 hover:text-white transition"
                    >Contact</a
                  >
                </li>
              </ul>
            </div>
            <div>
              <h4 class="text-sm font-semibold uppercase tracking-wider mb-4">
                Services
              </h4>
              <ul class="space-y-2">
                <li>
                  <a href="#" class="text-gray-400 hover:text-white transition"
                    >SEO/SEA</a
                  >
                </li>
                <li>
                  <a href="#" class="text-gray-400 hover:text-white transition"
                    >Personal Branding</a
                  >
                </li>
                <li>
                  <a href="#" class="text-gray-400 hover:text-white transition"
                    >Social Media</a
                  >
                </li>
              </ul>
            </div>
            <div>
              <h4 class="text-sm font-semibold uppercase tracking-wider mb-4">
                Social
              </h4>
              <div class="flex space-x-4">
                <a href="#" class="text-gray-400 hover:text-white transition">
                  <i data-feather="linkedin"></i>
                </a>
                <a href="#" class="text-gray-400 hover:text-white transition">
                  <i data-feather="instagram"></i>
                </a>
                <a href="#" class="text-gray-400 hover:text-white transition">
                  <i data-feather="twitter"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div
          class="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm"
        >
          <p>&copy; 2023 Rima Chérik. All rights reserved.</p>
        </div>
      </div>
    </footer>

    <script>
      // Mobile menu toggle
      document
        .getElementById("menu-btn")
        .addEventListener("click", function () {
          document.getElementById("mobile-menu").classList.toggle("hidden");
        });

      // Close mobile menu when clicking a link
      document.querySelectorAll("#mobile-menu a").forEach((link) => {
        link.addEventListener("click", function () {
          document.getElementById("mobile-menu").classList.add("hidden");
        });
      });

      // Smooth scrolling for anchor links
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth",
          });
        });
      });
    </script>
    <script>
      AOS.init();
    </script>
    <script>
      feather.replace();
    </script>
  </body>
</html>
