export default function Hero({title, subtitle, image}){
  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] flex items-end" style={{backgroundImage:`url(/images/${image})`, backgroundSize:'cover', backgroundPosition:'center'}}>
      <div className="w-full bg-gradient-to-t from-black/60 to-transparent p-8 md:p-16">
        <h1 className="text-4xl md:text-6xl font-bold text-white">{title}</h1>
        <p className="mt-2 text-white/90 max-w-2xl">{subtitle}</p>
      </div>
    </section>
  )
}
