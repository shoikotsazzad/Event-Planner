const services = [
  { icon: '💍', name: 'Weddings', count: '50+ Weddings Planned' },
  { icon: '🎊', name: 'Gaaye Holud', count: '80+ Holuds Styled' },
  { icon: '🥂', name: 'Reception', count: '60+ Grand Receptions' },
  { icon: '🏢', name: 'Corporate Events', count: '30+ Corporate Events' },
]

export default function IntroStrip() {
  return (
    <section className="bg-white py-10 border-b border-light">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {services.map((service, i) => (
            <div
              key={service.name}
              className={`flex flex-col items-center text-center py-6 px-4 ${
                i < services.length - 1 ? 'md:border-r border-light' : ''
              } ${i % 2 === 0 ? 'border-b md:border-b-0 border-light' : 'border-b md:border-b-0 border-light'}`}
            >
              <span className="text-2xl mb-3">{service.icon}</span>
              <h3 className="font-dm-serif text-deep text-base font-normal mb-1">{service.name}</h3>
              <p className="font-dm text-[12px] text-mauve">{service.count}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
