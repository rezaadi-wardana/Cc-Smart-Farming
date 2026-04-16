function Tagline() {
  return (
    <div className="px-5 flex items-center gap-2.5">
      <div className="w-5 h-5 rounded-full border border-green-900  bg-[url(./logo.png)] bg-cover bg-center" />
      <div className="w-1 h-0.5 bg-gradient-to-r from-green-600 to-sky-500  rounded-full" />
      <span className="text-green-900 text-sm font-medium">
        Pertanian Cerdas, Panen Berkualitas
      </span>
    </div>
  )
}

export default Tagline
