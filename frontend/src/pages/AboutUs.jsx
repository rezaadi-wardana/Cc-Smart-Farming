import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function AboutUs() {
  const navigate = useNavigate()

  return (
    <div className="min-h-full bg-green-50 pb-24">
      <div className="p-5 flex flex-col gap-7">
        <div className="flex items-center gap-5">
          <button
            onClick={() => navigate('/settings')}
            className="w-10 h-10 flex items-center justify-center"
          >
            <ArrowLeft className="w-6 h-6 text-green-900" />
          </button>
          <h1 className="text-2xl font-semibold font-['Poppins'] text-black">Tentang Kami</h1>
        </div>

        <div className="bg-white rounded-2xl border border-neutral-300 p-6">
          <div className="text-black text-xs text-base font-normal font-['Poppins'] leading-relaxed whitespace-pre-line">
            {`Crocodic Smart Farming adalah aplikasi pertanian cerdas yang dirancang untuk membantu petani dan pengelola lahan dalam mengoptimalkan hasil pertanian dengan memanfaatkan teknologi digital dan Internet of Things (IoT).

Melalui aplikasi ini, pengguna dapat:

• Menambahkan dan mengelola lahan sesuai kebutuhan.
• Mengontrol sistem penyiraman dan pemupukan otomatis.
• Memantau NPK (Nitrogen, Fosfor, Kalium) untuk kesuburan tanah.
• Melakukan monitoring kondisi tanah seperti suhu, pH, dan kelembapan.
• Memantau kondisi lingkungan, termasuk suhu, kelembapan udara, dan cuaca secara real time.

Kami hadir untuk mendukung pertanian modern yang lebih efisien, ramah lingkungan, dan berkelanjutan.

Crocodic Smart Farming
— Pertanian Cerdas, Panen Berkualitas`}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutUs
