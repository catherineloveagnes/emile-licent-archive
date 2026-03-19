import heroImg from '../assets/hero.png'

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen overflow-hidden flex items-center justify-center">
      {/* Vintage decorative frame */}
      <div className="absolute inset-0 bg-museum-parchment vintage-shadow">
        <img
          src={heroImg}
          alt="Émile Licent 历史照片"
          className="w-full h-full object-cover vintage-photo opacity-90"
        />
      </div>

      {/* Overlay pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-museum-dark/40 via-museum-burgundy/30 to-museum-dark/50"></div>

      {/* Decorative corner ornaments */}
      <div className="absolute top-8 left-8 text-museum-gold text-4xl opacity-60">❦</div>
      <div className="absolute top-8 right-8 text-museum-gold text-4xl opacity-60">❦</div>
      <div className="absolute bottom-8 left-8 text-museum-gold text-4xl opacity-60">❦</div>
      <div className="absolute bottom-8 right-8 text-museum-gold text-4xl opacity-60">❦</div>

      {/* Main content with vintage frame */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-8">
        <div className="relative bg-gradient-to-b from-museum-parchment/95 to-museum-cream/90 vintage-frame p-12 md:p-16 text-center">
          {/* Inner decorative border */}
          <div className="absolute inset-4 border border-museum-amber/30 pointer-events-none"></div>

          {/* Top decorative element */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4">
            <div className="bg-museum-parchment px-4">
              <span className="text-museum-amber text-2xl tracking-widest">❦ ❦ ❦</span>
            </div>
          </div>

          {/* Main title */}
          <h1 className="font-playfair text-4xl md:text-6xl lg:text-7xl font-bold text-museum-dark mb-6 vintage-text-shadow leading-tight">
            <span className="block text-museum-gold text-2xl md:text-3xl mb-2 font-crimson">Émile Licent</span>
            桑志华：逐梦东方的法国进士
          </h1>

          {/* Decorative divider */}
          <div className="flex items-center justify-center my-6">
            <div className="h-px bg-gradient-to-r from-transparent via-museum-amber to-transparent flex-1 max-w-xs"></div>
            <span className="text-museum-amber mx-4 text-lg">❦</span>
            <div className="h-px bg-gradient-to-r from-transparent via-museum-amber to-transparent flex-1 max-w-xs"></div>
          </div>

          {/* Subtitle */}
          <p className="font-crimson text-xl md:text-2xl text-museum-brown font-normal italic mb-8 max-w-3xl mx-auto leading-relaxed">
            一位法国科学家的远东科考传奇
          </p>

          {/* Bottom info card */}
          <div className="bg-museum-burgundy/10 border border-museum-amber/30 rounded-lg p-4 md:p-6 mt-8">
            <p className="font-crimson text-museum-brown text-lg">
              <span className="text-museum-gold font-semibold">1914-1939</span>
              {' '}
              在华北地区的25年科学考察
            </p>
          </div>

          {/* Bottom decorative element */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-4">
            <div className="bg-museum-parchment px-4">
              <span className="text-museum-amber text-2xl tracking-widest">❦ ❦ ❦</span>
            </div>
          </div>
        </div>
      </div>

      {/* Vintage scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="text-center">
          <svg className="w-6 h-6 text-museum-gold/70 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
          <span className="text-xs text-museum-gold/70 font-crimson">Scroll</span>
        </div>
      </div>
    </section>
  )
}

