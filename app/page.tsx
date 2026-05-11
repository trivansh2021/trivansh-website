export default function TrivanshInnovationsWebsite() {
  const products = [
    {
      name: "Premium Leather Wallet",
      category: "Class 18 Accessories",
      price: "₹1,499",
      image:
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Luxury Travel Bag",
      category: "Travel Collection",
      price: "₹3,999",
      image:
        "https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Corporate Office Backpack",
      category: "Business Collection",
      price: "₹2,499",
      image:
        "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Handcrafted Leather Belt",
      category: "Fashion Accessories",
      price: "₹999",
      image:
        "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className="border-b sticky top-0 bg-white/95 backdrop-blur z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
  <img
    src="/logo.jpeg"
    alt="Trivansh Logo"
    className="h-14 w-auto"
  />
</div>

          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-black">About</a>
            <a href="#products" className="hover:text-black">Products</a>
            <a href="#why" className="hover:text-black">Why Us</a>
            <a href="#contact" className="hover:text-black">Contact</a>
          </nav>

          <button className="bg-black text-white px-5 py-2 rounded-2xl hover:opacity-90">
            Shop Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1600&auto=format&fit=crop"
          alt="Hero"
          className="w-full h-[650px] object-cover"
        />

        <div className="absolute inset-0 z-20 flex items-center">
          <div className="max-w-7xl mx-auto px-6 text-white">
            <div className="max-w-2xl">
              <p className="uppercase tracking-[4px] text-sm mb-4">
                Premium Lifestyle & Leather Products
              </p>

              <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Welcome to Trivansh Innovations
              </h2>

              <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                A modern partnership firm engaged in online retail sales with a
                focus on premium quality products under the registered
                “Trivansh” trademark in Class-18.
              </p>

              <div className="flex gap-4 flex-wrap">
                <button className="bg-white text-black px-6 py-3 rounded-2xl font-semibold">
                  Explore Collection
                </button>

                <button className="border border-white px-6 py-3 rounded-2xl font-semibold">
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop"
              alt="About"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div>
            <p className="text-sm uppercase tracking-[3px] text-gray-500 mb-3">
              About Company
            </p>

            <h3 className="text-4xl font-bold mb-6">
              Building Trust Through Quality & Innovation
            </h3>

            <p className="text-gray-600 leading-relaxed mb-6">
              Trivansh Innovations is a partnership firm engaged in online
              retail sales, delivering premium products with a focus on style,
              durability, and customer satisfaction. Our “Trivansh” trademark
              under Class-18 reflects our commitment to excellence in leather
              and lifestyle products.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <h4 className="text-3xl font-bold">5000+</h4>
                <p className="text-gray-500 mt-2">Happy Customers</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <h4 className="text-3xl font-bold">100+</h4>
                <p className="text-gray-500 mt-2">Products Listed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="uppercase tracking-[4px] text-sm text-gray-500 mb-3">
              Product Collection
            </p>

            <h3 className="text-4xl font-bold mb-4">
              Featured Products
            </h3>

            <p className="text-gray-600 max-w-2xl mx-auto">
              Showcase all your online retail products with professional product
              images, descriptions, pricing, and direct purchase options.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300 border"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-72 w-full object-cover"
                />

                <div className="p-6">
                  <p className="text-sm text-gray-500 mb-2">
                    {product.category}
                  </p>

                  <h4 className="text-xl font-semibold mb-3">
                    {product.name}
                  </h4>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">
                      {product.price}
                    </span>

                    <button className="bg-black text-white px-4 py-2 rounded-xl text-sm">
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why" className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[4px] text-sm text-gray-400 mb-3">
            Why Choose Trivansh
          </p>

          <h3 className="text-4xl font-bold mb-14">
            Designed for Modern Online Retail
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
              <h4 className="text-2xl font-semibold mb-4">
                Premium Quality
              </h4>
              <p className="text-gray-300 leading-relaxed">
                Carefully selected products built with durability and elegant
                design standards.
              </p>
            </div>

            <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
              <h4 className="text-2xl font-semibold mb-4">
                Trusted Brand
              </h4>
              <p className="text-gray-300 leading-relaxed">
                Operating under the registered “Trivansh” trademark in Class-18.
              </p>
            </div>

            <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
              <h4 className="text-2xl font-semibold mb-4">
                Online Convenience
              </h4>
              <p className="text-gray-300 leading-relaxed">
                Easy product browsing, online inquiries, and seamless customer
                experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[4px] text-sm text-gray-500 mb-3">
            Contact Us
          </p>

          <h3 className="text-4xl font-bold mb-6">
            Let’s Build Your Brand Presence Online
          </h3>

          <p className="text-gray-600 max-w-2xl mx-auto mb-10">
            Add your company address, WhatsApp number, business email, social
            media handles, and online marketplace links here.
          </p>

          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <h4 className="font-semibold mb-2">Business Email</h4>
              <p className="text-gray-600">trivanshinnovations2021@gmail.com</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <h4 className="font-semibold mb-2">Phone Number</h4>
              <p className="text-gray-600">+91-9555311472</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border shadow-sm">
              <h4 className="font-semibold mb-2">North Delhi-110033</h4>
              <p className="text-gray-600">India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h4 className="text-xl font-bold">TRIVANSH</h4>
            <p className="text-sm text-gray-400">
              © 2026 Trivansh Innovations. All rights reserved.
            </p>
          </div>

          <div className="flex gap-6 text-sm text-gray-400">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Shipping Policy</a>
          </div>
        </div>
      {/* Floating WhatsApp Button */}
<a
  href="https://wa.me/919555311472"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition duration-300 z-50"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    className="w-8 h-8 fill-current"
  >
    <path d="M16.001 3C8.821 3 3 8.821 3 16c0 2.571.755 5.082 2.183 7.229L3 29l5.95-2.146A12.94 12.94 0 0016.001 29C23.18 29 29 23.179 29 16S23.18 3 16.001 3zm0 23.667a10.6 10.6 0 01-5.4-1.479l-.387-.229-3.53 1.273 1.15-3.64-.252-.374A10.607 10.607 0 015.333 16c0-5.882 4.785-10.667 10.668-10.667 5.882 0 10.666 4.785 10.666 10.667 0 5.882-4.784 10.667-10.666 10.667zm5.853-7.987c-.32-.16-1.893-.934-2.187-1.04-.293-.107-.507-.16-.72.16-.214.32-.827 1.04-1.014 1.254-.187.214-.374.24-.694.08-.32-.16-1.35-.497-2.57-1.584-.95-.847-1.592-1.894-1.778-2.214-.187-.32-.02-.493.14-.653.144-.143.32-.374.48-.56.16-.187.213-.32.32-.534.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.987-2.374-.26-.626-.527-.54-.72-.55l-.613-.01c-.214 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.667 0 1.573 1.146 3.093 1.306 3.306.16.214 2.253 3.44 5.46 4.823.763.33 1.358.527 1.822.674.766.244 1.463.21 2.014.127.614-.092 1.893-.774 2.16-1.52.267-.747.267-1.387.187-1.52-.08-.134-.293-.214-.613-.374z" />
  </svg>
</a></footer>
    </div>
  );
  }
  