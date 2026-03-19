import React from 'react';
import { BookOpen, Star, ArrowRight, Mail } from 'lucide-react';

const books = [
  {
    id: 1,
    title: "Alkimyogar",
    author: "Paulo Koelo",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600",
    price: "45 000 UZS"
  },
  {
    id: 2,
    title: "Sariq devni minib",
    author: "Xudoyberdi To'xtaboyev",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=600",
    price: "35 000 UZS"
  },
  {
    id: 3,
    title: "Raqamli Qal'a",
    author: "Den Braun",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600",
    price: "60 000 UZS"
  },
  {
    id: 4,
    title: "O'tkan kunlar",
    author: "Abdulla Qodiriy",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
    price: "50 000 UZS"
  }
];

function App() {
  return (
    <div className="min-h-screen bg-natural-beige text-dark-brown font-sans selection:bg-natural-green selection:text-white">
      {/* Navbar */}
      <nav className="bg-natural-sand/80 backdrop-blur-md sticky top-0 z-50 border-b border-natural-brown/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2 cursor-pointer">
              <BookOpen className="h-8 w-8 text-natural-green" />
              <span className="text-2xl font-bold tracking-tight text-dark-brown">Kitob Uyasi</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-dark-brown hover:text-natural-green transition-colors font-medium">Bosh sahifa</a>
              <a href="#oyning-kitobi" className="text-dark-brown hover:text-natural-green transition-colors font-medium">Oy Kitobi</a>
              <a href="#kitoblar" className="text-dark-brown hover:text-natural-green transition-colors font-medium">Kitoblar</a>
              <a href="#klub" className="text-dark-brown hover:text-natural-green transition-colors font-medium">Klub</a>
            </div>
            <button className="bg-natural-green hover:bg-leaf-green text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Kirish
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-natural-beige to-natural-sand opacity-90"></div>
          <img 
            src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=2000" 
            alt="Library background" 
            className="w-full h-full object-cover mix-blend-overlay opacity-30"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-natural-brown/10 text-natural-brown font-semibold tracking-wider text-sm mb-6 border border-natural-brown/20 shadow-sm">
            YANGI UMIDLAR
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-dark-brown tracking-tight mb-8 leading-tight">
            O'zingizni yangi dunyolarda <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-natural-green to-natural-brown">
              kashf eting
            </span>
          </h1>
          <p className="mt-4 text-xl text-dark-brown/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            Bizning kutubxonamizda sizni minglab yangi sarguzashtlar, qahramonlar va kashfiyotlar kutmoqda. O'z kitobingizni toping!
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-natural-brown hover:bg-dark-brown text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-2">
              Kitoblarni ko'rish <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Oyning eng yaxshi kitobi Block */}
      <section id="oyning-kitobi" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark-brown">Oyning eng yaxshi kitobi</h2>
            <div className="w-24 h-1.5 bg-natural-green mx-auto mt-6 rounded-full"></div>
          </div>
          
          <div className="bg-natural-sand rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-natural-sand shadow-natural-brown/20 group">
            <div className="md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <Star className="text-yellow-500 fill-yellow-500 w-6 h-6" />
                <Star className="text-yellow-500 fill-yellow-500 w-6 h-6" />
                <Star className="text-yellow-500 fill-yellow-500 w-6 h-6" />
                <Star className="text-yellow-500 fill-yellow-500 w-6 h-6" />
                <Star className="text-yellow-500 fill-yellow-500 w-6 h-6" />
                <span className="text-dark-brown font-semibold ml-2">(4.9/5)</span>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold text-dark-brown mb-4 leading-tight">Yulduzlar aybdor</h3>
              <p className="text-lg text-natural-brown font-medium mb-6">Jon Grin</p>
              <p className="text-dark-brown/80 text-lg mb-8 leading-relaxed">
                Bu asar inson qalbining eng nozik torlarini chertuvchi, hayot va o'lim, muhabbat va umid haqida so'zlaydigan betakror roman. O'qing va o'zingizni butunlay boshqa dunyoda his eting.
              </p>
              <div className="flex items-center gap-6">
                <span className="text-3xl font-bold text-natural-green">38 000 UZS</span>
                <button className="bg-dark-brown hover:bg-black text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                  Xarid qilish
                </button>
              </div>
            </div>
            <div className="md:w-1/2 relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=800&q=80"
                alt="Oyning eng yaxshi kitobi"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-6 right-6 bg-natural-green text-white px-4 py-2 rounded-full font-bold shadow-lg transform rotate-3">
                Top Tanlov
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Book List Section */}
      <section id="kitoblar" className="py-24 bg-natural-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-dark-brown mb-4">Ommabop kitoblar</h2>
              <p className="text-lg text-dark-brown/70">Kitobxonlar tomonidan eng ko'p o'qilayotgan asarlar</p>
            </div>
            <button className="text-natural-green font-semibold hover:text-leaf-green flex items-center gap-1 group">
              Barchasini ko'rish <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {books.map((book) => (
              <div key={book.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl shadow-md transition-all duration-300 group-hover:shadow-xl mb-4 aspect-[3/4] bg-white">
                  <img 
                    src={book.image} 
                    alt={book.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <button className="w-full bg-white text-dark-brown font-bold py-3 rounded-full hover:bg-natural-sand transition-colors">
                      Savatga qo'shish
                    </button>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-dark-brown mb-1 group-hover:text-natural-green transition-colors">{book.title}</h3>
                  <p className="text-natural-brown mb-2">{book.author}</p>
                  <p className="text-lg font-bold text-leaf-green">{book.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section id="klub" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-natural-green"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/az-subtle.png')] opacity-20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Mail className="w-16 h-16 text-natural-sand mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Kitob klubimizga qo'shiling</h2>
          <p className="text-xl text-natural-sand mb-10 max-w-2xl mx-auto">
            Yangi kitoblar, maxsus chegirmalar va oylik kitobxonlar uchrashuvlari haqida birinchilardan bo'lib xabardor bo'ling.
          </p>
          
          <form className="max-w-md mx-auto relative group" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Email manzilingizni kiriting" 
              className="w-full pl-6 pr-36 py-4 rounded-full bg-white text-dark-brown focus:outline-none focus:ring-4 focus:ring-natural-sand/50 shadow-lg transition-shadow text-lg"
              required
            />
            <button 
              type="submit"
              className="absolute right-2 top-2 bottom-2 bg-natural-brown hover:bg-dark-brown text-white px-6 rounded-full font-bold transition-colors shadow-md"
            >
              A'zo bo'lish
            </button>
          </form>
          <p className="mt-4 text-natural-sand/80 text-sm">Spam yubormaymiz, faqat qiziqarli xabarlar!</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-brown text-natural-beige py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-natural-green" />
            <span className="text-2xl font-bold tracking-tight">Kitob Uyasi</span>
          </div>
          <div className="text-natural-sand/60 text-sm text-center">
            &copy; {new Date().getFullYear()} Kitob Uyasi. Barcha huquqlar himoyalangan.
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-natural-green transition-colors">Telegram</a>
            <a href="#" className="hover:text-natural-green transition-colors">Instagram</a>
            <a href="#" className="hover:text-natural-green transition-colors">Facebook</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
