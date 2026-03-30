import { useState } from 'react'
import { Search, Phone, Mail, MapPin, Clock, ShoppingCart, Heart, Eye, RefreshCw, Facebook, Send, ChevronRight, X } from 'lucide-react'
import './App.css'

const courses = [
  { id: 1, name: "Croissant Golden Layer", price: 115, date: "April 6, 2026", time: "9:00 AM - 5:00 PM", image: "/images/croissant1.jpg" },
  { id: 2, name: "Tart-lover", price: 130, date: "April 29, 2026", time: "9:00 AM - 5:00 PM", image: "/images/tart1.jpg" },
  { id: 3, name: "Matcha Ateliers", price: 125, date: "April 8, 2026", time: "9:00 AM - 5:00 PM", image: "/images/matcha1.jpg" },
  { id: 4, name: "French-Croissants", price: 222, date: "April 4-5, 2026", time: "9:00 AM - 5:00 PM", image: "/images/croissant2.jpg" },
  { id: 5, name: "Birthday Vintage Cake v2", price: 247, date: "April 3-4, 2026", time: "9:00 AM - 5:00 PM", image: "/images/cake1.jpg" },
  { id: 6, name: "Hong-kong Fluffy", price: 145, date: "April 6, 2026", time: "9:00 AM - 5:00 PM", image: "/images/bread1.jpg" },
  { id: 7, name: "Korea Bread V1", price: 185, date: "April 1-2, 2026", time: "9:00 AM - 4:00 PM", image: "/images/pastry1.jpg" },
  { id: 8, name: "Pie-Puff Pastry", price: 155, date: "April 9, 2026", time: "9:00 AM - 6:00 PM", image: "/images/baking1.jpg" },
]

const products = [
  { id: 1, name: "Croissant Classic", price: 299, time: "9:00 AM - 5:00 PM", category: "Croissant", image: "/images/croissant1.jpg" },
  { id: 2, name: "Hong-Kong Fluffy", price: 235, time: "9:00 AM - 4:30 PM", category: "Bread", image: "/images/bread1.jpg" },
  { id: 3, name: "Macha ATELIERS", price: 399, time: "9:00 AM - 4:30 PM", category: "Cake", image: "/images/matcha1.jpg" },
  { id: 4, name: "COMMERCIAL BOX CAKE", price: 275, time: "9:00 AM - 5:00 PM", category: "Cake", image: "/images/cake2.jpg" },
  { id: 5, name: "Carlotte Cake", price: 275, time: "9:00 AM - 3:00 PM", category: "Cake", image: "/images/cake3.jpg" },
  { id: 6, name: "BIRTHDAY CAKE V8", price: 592, time: "9:00 AM - 5:00 PM", category: "Cake", image: "/images/cake1.jpg" },
  { id: 7, name: "French Croissant", price: 498, time: "9:00 AM - 5:00 PM", category: "Croissant", image: "/images/croissant2.jpg" },
  { id: 8, name: "Classic Tart", price: 390, time: "9:00 AM - 5:00 PM", category: "Cheese tart", image: "/images/tart1.jpg" },
  { id: 9, name: "Chocolate Croissant", price: 298, time: "9:00 AM - 5:00 PM", category: "Croissant", image: "/images/pastry1.jpg" },
  { id: 10, name: "Korea Bread V1", price: 412, time: "9:00 AM - 5:00 PM", category: "Bread", image: "/images/baking1.jpg" },
  { id: 11, name: "Tiramisu Classic", price: 350, time: "9:00 AM - 5:00 PM", category: "Tiramisu", image: "/images/tiramisu1.jpg" },
  { id: 12, name: "Cookie Butter", price: 180, time: "9:00 AM - 5:00 PM", category: "Cookie", image: "/images/cookie1.jpg" },
  { id: 13, name: "Tiramisu Deluxe", price: 420, time: "9:00 AM - 5:00 PM", category: "Tiramisu", image: "/images/tiramisu2.jpg" },
  { id: 14, name: "Swiss Roll", price: 290, time: "8:30 AM - 5:00 PM", category: "Cake", image: "/images/cake2.jpg" },
  { id: 15, name: "Pie-Puff Pastry", price: 155, time: "9:00 AM - 6:00 PM", category: "Bread", image: "/images/pastry1.jpg" },
]

const categories = ["All", "Cake", "Bread", "Cheese tart", "Tiramisu", "Croissant", "Cookie"]
const navItems = ["Home", "About", "Courses", "Products", "Contact"]

function Img({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        const t = e.target as HTMLImageElement
        t.onerror = null
        t.src = `https://placehold.co/600x400/f0fdf4/16a34a/png?text=${encodeURIComponent(alt)}`
      }}
    />
  )
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [cartItems, setCartItems] = useState<number[]>([])
  const [showCart, setShowCart] = useState(false)
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)

  const filteredProducts = products.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCat && matchSearch
  })

  const addToCart = (id: number) => setCartItems(prev => [...prev, id])
  const removeFromCart = (i: number) => setCartItems(prev => prev.filter((_, idx) => idx !== i))
  const cartTotal = cartItems.reduce((s, id) => s + (products.find(p => p.id === id)?.price || 0), 0)

  return (
    <div className="min-h-screen bg-white font-sans">
      <div className="bg-gradient-to-r from-green-50 to-green-100 h-16" />

      <header className="bg-gradient-to-b from-green-50 to-white py-6 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 bg-amber-50 rounded-lg border-2 border-green-800 flex items-center justify-center shadow-sm">
              <div className="text-center">
                <span className="text-green-800 font-black text-lg leading-none" style={{ fontFamily: 'Georgia, serif' }}>MoNy</span>
                <span className="text-green-800 font-bold text-xs block -mt-0.5">BAKEY</span>
              </div>
            </div>
          </div>
          <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-wide">MONY BAKEY</h1>
            <p className="text-gray-500 text-sm mt-1">&quot;Mony Bakey &ndash; Taste of Bake &amp; Art&quot;</p>
          </div>
          <div className="text-right space-y-2">
            <div className="text-sm text-gray-600">
              <p>monybakey@gmail.com</p>
              <p>087777237</p>
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Search for course..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border border-gray-300 rounded-full px-4 py-2 pr-10 text-sm w-56 focus:outline-none focus:border-green-500"
              />
              <Search className="absolute right-3 top-2.5 text-gray-400" size={16} />
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-green-600 text-white">
        <div className="max-w-6xl mx-auto flex justify-center gap-8 py-3">
          {navItems.map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-green-200 transition-colors text-sm font-medium tracking-wide">{item}</a>
          ))}
        </div>
      </nav>

      <section id="courses" className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Upcoming Classes</h2>
          <div className="w-16 h-1 bg-green-500 mx-auto mb-8 rounded-full" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map(c => (
              <div key={c.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow group">
                <div className="relative h-48 overflow-hidden">
                  <Img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <span className="absolute top-3 right-3 bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow">${c.price}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-green-700 text-center mb-2">{c.name}</h3>
                  <div className="bg-green-50 text-green-700 text-xs text-center py-2 px-3 rounded-lg">
                    <p className="font-medium">{c.date}</p>
                    <p>{c.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-right mt-6">
            <a href="#" className="text-green-600 hover:text-green-700 font-medium inline-flex items-center gap-1">See More Classes <ChevronRight size={16} /></a>
          </div>
        </div>
      </section>

      <section id="products" className="py-12 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Our Products</h2>
          <div className="w-16 h-1 bg-green-500 mx-auto mb-8 rounded-full" />
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat ? 'bg-green-500 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-green-50 border border-gray-200'}`}
              >
                {cat}{cat === "All" && <span className="bg-green-600 text-white text-xs px-1.5 py-0.5 rounded-full ml-1">{products.length}</span>}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {filteredProducts.map(p => (
              <div
                key={p.id}
                className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-all relative"
                onMouseEnter={() => setHoveredProduct(p.id)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                {hoveredProduct === p.id && (
                  <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                    <button className="bg-white p-2 rounded-full shadow hover:bg-green-50 transition-colors"><Heart size={14} className="text-gray-500" /></button>
                    <button className="bg-white p-2 rounded-full shadow hover:bg-green-50 transition-colors"><Eye size={14} className="text-gray-500" /></button>
                    <button className="bg-white p-2 rounded-full shadow hover:bg-green-50 transition-colors"><RefreshCw size={14} className="text-gray-500" /></button>
                  </div>
                )}
                <div className="h-36 overflow-hidden">
                  <Img src={p.image} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-sm text-gray-800 mb-1 truncate">{p.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-500 font-bold">${p.price}</span>
                    <button onClick={() => addToCart(p.id)} className="bg-orange-400 hover:bg-orange-500 text-white p-2 rounded-full transition-colors shadow-sm">
                      <ShoppingCart size={14} />
                    </button>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{p.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-16 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <Img src="/images/bakery-hero.jpg" alt="Beautiful decorated cake from Mony Bakey" className="rounded-2xl shadow-lg w-full h-80 object-cover" />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-green-700 mb-2">About Mony Bakey</h2>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Bake, Create, Learn</h3>
            <p className="text-gray-500 mb-4">Join our professional baking courses</p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-2"><span className="text-green-500 mt-1">&#x2022;</span>Professional baking courses for all levels (croissants, cakes, tarts, breads, etc.)</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-1">&#x2022;</span>Small class sizes of 6-12 students</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-1">&#x2022;</span>Hands-on experience with premium ingredients and professional equipment</li>
              <li className="flex items-start gap-2"><span className="text-green-500 mt-1">&#x2022;</span>Certificate of completion provided (recognized by industry partners)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 bg-green-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-green-700 mb-8">Key Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "\uD83C\uDF70", title: "Quality Ingredients", desc: "We use only premium, imported ingredients for the best baking results." },
              { icon: "\uD83C\uDF93", title: "Expert Instructors", desc: "Learn from experienced pastry chefs with international training." },
              { icon: "\uD83D\uDCBC", title: "Career Support", desc: "Get guidance and support to start your own bakery business." },
            ].map(v => (
              <div key={v.title} className="text-center p-6 bg-white rounded-xl shadow-sm">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">{v.icon}</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 bg-gradient-to-r from-green-500 to-green-600 text-white text-center">
        <h2 className="text-2xl font-bold mb-2">Ready to start your baking journey?</h2>
        <p className="mb-6 text-green-100">Sign up for our courses and discover the art of baking</p>
        <a href="#contact" className="inline-block bg-white text-green-600 font-semibold px-8 py-3 rounded-full hover:bg-green-50 transition-colors shadow-lg">Register Now</a>
      </section>

      <section id="contact" className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-green-800 font-black text-sm" style={{ fontFamily: 'Georgia, serif' }}>MoNy</span>
            </div>
            <h2 className="text-3xl font-bold text-green-700 mb-2">Contact Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h3 className="font-semibold text-gray-800 mb-6 text-lg">Send us a message</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Your name" className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 w-full" />
                  <input type="email" placeholder="your@email.com" className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 w-full" />
                </div>
                <input type="text" placeholder="Phone number" className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 w-full" />
                <select className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 w-full text-gray-500">
                  <option>Select a course...</option>
                  {courses.map(c => <option key={c.id}>{c.name}</option>)}
                </select>
                <textarea placeholder="Your message..." rows={4} className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 w-full resize-none" />
                <button className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors w-full flex items-center justify-center gap-2">
                  <Send size={16} /> Send Message
                </button>
              </form>
            </div>
            <div className="space-y-6">
              <h3 className="font-semibold text-gray-800 text-lg">Get in touch</h3>
              {[
                { icon: Phone, label: "Phone", value: "+855 87 777 237", sub: "Mon-Sat: 8AM-6PM" },
                { icon: Mail, label: "Email", value: "monybakey@gmail.com", sub: "We reply within 24 hours" },
                { icon: MapPin, label: "Address", value: "Phnom Penh, Cambodia", sub: "" },
                { icon: Clock, label: "Hours", value: "Mon-Sat: 8AM-6PM", sub: "" },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-full"><item.icon className="text-green-600" size={20} /></div>
                  <div>
                    <p className="font-medium text-gray-800">{item.label}</p>
                    <p className="text-gray-600">{item.value}</p>
                    {item.sub && <p className="text-sm text-gray-400">{item.sub}</p>}
                  </div>
                </div>
              ))}
              <div className="rounded-xl overflow-hidden shadow-sm mt-4 h-48">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125318.04893690184!2d104.8!3d11.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109513dc76a6be3%3A0x9c010ee85ab525bb!2sPhnom%20Penh%2C%20Cambodia!5e0!3m2!1sen!2sus!4v1"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="Mony Bakey Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-b from-gray-800 to-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-black text-xs" style={{ fontFamily: 'Georgia, serif' }}>MoNy</span>
                </div>
                <h3 className="font-bold text-lg">Mony Bakey</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Mony Bakey has been providing professional baking education since 2020, helping aspiring bakers master the art of pastry making.
              </p>
              <div className="space-y-2 text-sm text-gray-400">
                <p className="flex items-center gap-2"><MapPin size={14} /> Phnom Penh, Cambodia</p>
                <p className="flex items-center gap-2"><Phone size={14} /> +855 87 777 237</p>
                <p className="flex items-center gap-2"><Mail size={14} /> monybakey@gmail.com</p>
                <p className="flex items-center gap-2"><Clock size={14} /> Mon-Sat: 8AM-6PM</p>
              </div>
              <div className="flex gap-3 mt-4">
                <a href="#" className="bg-gray-700 hover:bg-green-600 w-9 h-9 rounded-full flex items-center justify-center transition-colors"><Facebook size={16} /></a>
                <a href="#" className="bg-gray-700 hover:bg-green-600 w-9 h-9 rounded-full flex items-center justify-center transition-colors text-xs font-bold">IG</a>
                <a href="#" className="bg-gray-700 hover:bg-green-600 w-9 h-9 rounded-full flex items-center justify-center transition-colors"><Send size={16} /></a>
                <a href="#" className="bg-gray-700 hover:bg-green-600 w-9 h-9 rounded-full flex items-center justify-center transition-colors text-xs font-bold">TK</a>
              </div>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                {["Our Courses", "Products", "About Us", "Gallery", "Contact"].map(link => (
                  <li key={link}><a href="#" className="hover:text-green-400 transition-colors flex items-center gap-1"><ChevronRight size={14} /> {link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Our Specialties</h3>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { name: "Tiramisu", img: "tiramisu1" },
                  { name: "Croissant", img: "croissant1" },
                  { name: "Swiss Roll", img: "pastry1" },
                  { name: "Cake", img: "cake1" },
                ].map(item => (
                  <div key={item.name} className="text-center">
                    <div className="w-14 h-14 bg-gray-700 rounded-full mx-auto mb-1 overflow-hidden">
                      <Img src={`/images/${item.img}.jpg`} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-xs text-gray-400">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-green-700 rounded-xl p-6 mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-lg">Stay updated with Mony Bakey</h3>
                <p className="text-green-200 text-sm">Subscribe to get the latest courses, recipes, and promotions!</p>
              </div>
              <div className="flex w-full md:w-auto">
                <input type="email" placeholder="Enter your email" className="bg-green-800 text-white placeholder-green-300 px-4 py-3 rounded-l-lg text-sm focus:outline-none flex-1 md:w-72" />
                <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-r-lg transition-colors whitespace-nowrap">Subscribe</button>
              </div>
            </div>
          </div>
          <div className="text-center text-gray-500 text-sm border-t border-gray-700 pt-6">
            <p>&copy; 2025 Mony Bakey. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <button onClick={() => setShowCart(!showCart)} className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all z-50">
        <ShoppingCart size={24} />
        {cartItems.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">{cartItems.length}</span>
        )}
      </button>

      {showCart && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowCart(false)} />
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-lg">Shopping Cart</h3>
              <button onClick={() => setShowCart(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            {cartItems.length === 0 ? (
              <p className="text-gray-400 text-center py-8">Your cart is empty</p>
            ) : (
              <>
                <div className="space-y-4">
                  {cartItems.map((id, index) => {
                    const product = products.find(p => p.id === id)
                    if (!product) return null
                    return (
                      <div key={index} className="flex items-center gap-3 border-b border-gray-100 pb-3">
                        <Img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{product.name}</p>
                          <p className="text-orange-500 text-sm font-bold">${product.price}</p>
                        </div>
                        <button onClick={() => removeFromCart(index)} className="text-red-400 hover:text-red-600"><X size={16} /></button>
                      </div>
                    )
                  })}
                </div>
                <div className="border-t border-gray-200 mt-4 pt-4">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span className="text-green-600">${cartTotal}</span>
                  </div>
                  <button className="bg-green-500 hover:bg-green-600 text-white w-full py-3 rounded-lg mt-4 font-semibold transition-colors">Checkout</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
