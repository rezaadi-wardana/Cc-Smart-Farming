import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, QrCode, Scan, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import LandItemCard from "@/components/lands/LandItemCard";
import { landService } from "../services/api";

function Lands() {
  const navigate = useNavigate();
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCropType, setSelectedCropType] = useState("Semua");
  
  const [dialogStep, setDialogStep] = useState(0);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    crop_type: "",
    size: "",
  });
  
  const [sensors, setSensors] = useState({
    auto_watering: false,
    auto_fertilizing: false,
    npk: false,
    soil_temperature: false,
    soil_moisture: false,
    soil_ph: false,
    env_temperature: false,
    env_humidity: false,
    weather: false,
  });
  
  const [createdLand, setCreatedLand] = useState(null);

  useEffect(() => {
    fetchLands();
  }, []);

  const fetchLands = async () => {
    try {
      const response = await landService.getAll();
      setLands(response.data.data);
    } catch (error) {
      console.error("Error fetching lands:", error);
      setLands([
        { id: 1, name: "Lahan 1", size: 2, crop_type: "Padi" },
        { id: 2, name: "Lahan 2", size: 4, crop_type: "Jagung" },
        { id: 3, name: "Lahan 3", size: 3, crop_type: "Kedelai" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const openDialog = () => {
    setDialogStep(1);
    setIsDialogOpen(true);
    setFormData({ name: "", crop_type: "", size: "" });
    setSensors({
      auto_watering: false,
      auto_fertilizing: false,
      npk: false,
      soil_temperature: false,
      soil_moisture: false,
      soil_ph: false,
      env_temperature: false,
      env_humidity: false,
      weather: false,
    });
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setDialogStep(0);
  };

  const handleCreateLand = async () => {
    try {
      const landData = {
        name: formData.name,
        crop_type: formData.crop_type,
        size: parseFloat(formData.size),
        location: "Indonesia",
        auto_watering: sensors.auto_watering,
        auto_fertilizing: sensors.auto_fertilizing,
        npk: sensors.npk ? 50 : 0,
        soil_temperature: sensors.soil_temperature ? 25 : 0,
        soil_moisture: sensors.soil_moisture ? 50 : 0,
        soil_ph: sensors.soil_ph ? 7 : 0,
        env_temperature: sensors.env_temperature ? 28 : 0,
        env_humidity: sensors.env_humidity ? 65 : 0,
      };

      const response = await landService.create(landData);
      setCreatedLand(response.data.data);
      setDialogStep(5);
      fetchLands();
    } catch (error) {
      console.error("Error creating land:", error);
      const mockLand = {
        id: lands.length + 1,
        name: formData.name,
        crop_type: formData.crop_type,
        size: parseFloat(formData.size),
      };
      setCreatedLand(mockLand);
      setLands([...lands, mockLand]);
      setDialogStep(5);
    }
  };

  const sensorOptions = [
    { key: "auto_watering", label: "Penyiraman Otomatis" },
    { key: "auto_fertilizing", label: "Pemupukan Otomatis" },
    { key: "npk", label: "Monitoring NPK" },
    { key: "soil_temperature", label: "Monitoring Suhu Tanah" },
    { key: "soil_moisture", label: "Monitoring Kelembapan Tanah" },
    { key: "soil_ph", label: "Monitoring pH Tanah" },
    { key: "env_temperature", label: "Monitoring Suhu Lingkungan" },
    { key: "env_humidity", label: "Monitoring Kelembapan Lingkungan" },
    { key: "weather", label: "Monitoring Cuaca" },
  ];

  const uniqueCropTypes = ["Semua", ...new Set(lands.map(land => land.crop_type))];
  
  const filteredLands = selectedCropType === "Semua" 
    ? lands 
    : lands.filter(land => land.crop_type === selectedCropType);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-900"></div>
      </div>
    );
  }

  return (
    <div className="px-5 py-5 flex flex-col gap-3.5 bg-[#F4FAF4]">
      <div className="flex flex-col gap-3 justify-between">
        <div className="flex flex-col">
          <h1 className="text-green-950 text-[1.5em] font-semibold">Lahan</h1>
          <p className="text-green-900 text-sm font-medium">
            Jumlah : {lands.length} lahan
          </p>
        </div>
        <div className="flex gap-2 overflow-x-auto flex-nowrap whitespace-nowrap p-2 scrollbar-hide scroll-smooth">
          {uniqueCropTypes.map((cropType) => (
            <Button
              key={cropType}
              onClick={() => setSelectedCropType(cropType)}
              className={`text-xs p-[10px] flex-shrink-0 border ${
                selectedCropType === cropType
                  ? "bg-white text-green-900 border-green-900 hover:bg-gray-100" 
                  : "bg-green-900 text-white border-green-900"
              }`}
            >
              {cropType}
            </Button>
          ))}
        </div>

        <Button 
          onClick={openDialog}
          className="w-full bg-green-900 p-8 rounded-lg flex justify-center items-center gap-3"
        >
          <div className="h-5 w-5 flex items-center justify-center bg-white rounded-full">
            <Plus className="w-5 h-5 text-green-900" />
          </div>
          <p>Tambah Lahan</p>
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-2.5 overflow-y-auto flex-nowrap whitespace-nowrap p-2 scrollbar-hide scroll-smooth mb-10">
        {filteredLands.map((land) => (
          <LandItemCard
            key={land.id}
            land={land}
            onViewDetail={() => navigate(`/lands/${land.id}`)}
          />
        ))}
      </div>

      {/* Dialog Step 1: Tambah Lahan */}
      <Dialog open={isDialogOpen && dialogStep === 1} onOpenChange={(open) => !open && closeDialog()}>
        <DialogContent className="fixed bottom-0 left-0 right-0 h-[50vh] max-w-[390px] mx-auto rounded-t-3xl data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom">
          <DialogHeader className="pt-6 px-6">
            <DialogTitle className="text-xl">Tambah Lahan</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 px-6 py-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Nama Lahan</Label>
              <Input
                id="name"
                placeholder="Masukkan nama lahan"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="crop_type">Jenis Tanaman</Label>
              <Input
                id="crop_type"
                placeholder="Masukkan jenis tanaman"
                value={formData.crop_type}
                onChange={(e) => setFormData({ ...formData, crop_type: e.target.value })}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="size">Luas Lahan (Ha)</Label>
              <Input
                id="size"
                type="number"
                placeholder="Masukkan luas lahan"
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
              />
            </div>
          </div>
          <div className="flex gap-3 px-6 pb-6 mt-auto">
            <Button variant="outline" className="flex-1" onClick={closeDialog}>
              Batal
            </Button>
            <Button 
              className="flex-1 bg-green-900" 
              onClick={() => setDialogStep(2)}
              disabled={!formData.name || !formData.crop_type || !formData.size}
            >
              Selanjutnya
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog Step 2: Sambungkan Perangkat Sensor */}
      <Dialog open={isDialogOpen && dialogStep === 2} onOpenChange={(open) => !open && closeDialog()}>
        <DialogContent className="fixed bottom-0 left-0 right-0 h-[50vh] max-w-[390px] mx-auto rounded-t-3xl data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom">
          <DialogHeader className="pt-6 px-6 text-center">
            <DialogTitle className="text-xl">Sambungkan Perangkat Sensor</DialogTitle>
            <DialogDescription className="text-base mt-2">Pindai Kode</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center gap-6 px-6 py-4 flex-1">
            <div className="w-40 h-40 bg-gray-100 rounded-xl flex items-center justify-center border-2 border-dashed border-green-900/30">
              <QrCode className="w-24 h-24 text-green-900/50" />
            </div>
            <Button 
              className="bg-green-900 gap-2"
              onClick={() => setDialogStep(3)}
            >
              <QrCode className="w-5 h-5" />
              Pindai QR Code
            </Button>
          </div>
          <div className="flex gap-3 px-6 pb-6">
            <Button variant="outline" className="flex-1" onClick={() => setDialogStep(1)}>
              Kembali
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog Step 3: ESP32 Connection */}
      <Dialog open={isDialogOpen && dialogStep === 3} onOpenChange={(open) => !open && closeDialog()}>
        <DialogContent className="fixed bottom-0 left-0 right-0 h-[50vh] max-w-[390px] mx-auto rounded-t-3xl data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom">
          <DialogHeader className="pt-6 px-6 text-center">
            <DialogTitle className="text-xl">ESP32-{formData.name || "Lahan"}</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center gap-6 px-6 py-4 flex-1">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
              <Scan className="w-12 h-12 text-green-900" />
            </div>
            <Button 
              className="bg-green-900 w-full"
              onClick={() => setDialogStep(4)}
            >
              Sambungkan Perangkat Sensor
            </Button>
          </div>
          <div className="flex gap-3 px-6 pb-6">
            <Button variant="outline" className="flex-1" onClick={() => setDialogStep(2)}>
              Kembali
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog Step 4: Pilih Sensor */}
      <Dialog open={isDialogOpen && dialogStep === 4} onOpenChange={(open) => !open && closeDialog()}>
        <DialogContent className="fixed bottom-0 left-0 right-0 h-[50vh] max-w-[390px] mx-auto rounded-t-3xl data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom overflow-hidden">
          <DialogHeader className="pt-6 px-6">
            <DialogTitle className="text-xl">Pilih Sensor yang digunakan</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-3 px-6 py-4 overflow-y-auto flex-1">
            {sensorOptions.map((sensor) => (
              <div key={sensor.key} className="flex items-center gap-3">
                <Checkbox
                  id={sensor.key}
                  checked={sensors[sensor.key]}
                  onCheckedChange={(checked) => setSensors({ ...sensors, [sensor.key]: checked })}
                />
                <Label htmlFor={sensor.key} className="text-sm font-normal cursor-pointer">
                  {sensor.label}
                </Label>
              </div>
            ))}
          </div>
          <div className="flex gap-3 px-6 pb-6">
            <Button variant="outline" className="flex-1" onClick={() => setDialogStep(3)}>
              Batal
            </Button>
            <Button 
              className="flex-1 bg-green-900" 
              onClick={handleCreateLand}
            >
              Selanjutnya
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog Step 5: Success */}
      <Dialog open={isDialogOpen && dialogStep === 5} onOpenChange={(open) => !open && closeDialog()}>
        <DialogContent 
          showClose={false}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] rounded-2xl p-6"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <p className="text-center text-green-900 font-semibold">
              [{createdLand?.name}] Berhasil ditambahkan
            </p>
            <div className="flex gap-3 w-full">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => {
                  closeDialog();
                  if (createdLand?.id) {
                    navigate(`/lands/${createdLand.id}`);
                  }
                }}
              >
                Detail
              </Button>
              <Button 
                className="flex-1 bg-green-900"
                onClick={closeDialog}
              >
                Selesai
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Lands;
