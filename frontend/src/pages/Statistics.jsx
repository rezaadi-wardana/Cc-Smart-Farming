import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Plus,
  Droplets,
  Leaf,
  QrCode,
  Scan,
} from "lucide-react";
import { statisticsService, landService } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const tabs = [
  { id: "daily", label: "Harian" },
  { id: "weekly", label: "Mingguan" },
  { id: "monthly", label: "Bulanan" },
];

function Statistics() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("daily");
  const [selectedLand, setSelectedLand] = useState({
    id: "all",
    name: "Semua Lahan",
  });
  const [lands, setLands] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isSensorDialogOpen, setIsSensorDialogOpen] = useState(false);
  const [sensorDialogStep, setSensorDialogStep] = useState(1);

  const [editFormData, setEditFormData] = useState({
    name: "",
    crop_type: "",
    size: "",
  });

  useEffect(() => {
    fetchLands();
    fetchWeather();
  }, []);

  useEffect(() => {
    fetchStatistics();
  }, [selectedLand, activeTab]);

  useEffect(() => {
    if (selectedLand.id !== "all") {
      setEditFormData({
        name: selectedLand.name || "",
        crop_type: selectedLand.crop_type || "",
        size: selectedLand.size?.toString() || "",
      });
    }
  }, [selectedLand]);

  const fetchLands = async () => {
    try {
      const response = await landService.getAll();
      setLands([{ id: "all", name: "Semua Lahan" }, ...response.data.data]);
    } catch (error) {
      console.error("Error fetching lands:", error);
      setLands([
        { id: "all", name: "Semua Lahan" },
        {
          id: 1,
          name: "Lahan 1",
          size: 2,
          crop_type: "Padi",
          auto_watering: true,
          auto_fertilizing: false,
        },
        {
          id: 2,
          name: "Lahan 2",
          size: 4,
          crop_type: "Jagung",
          auto_watering: false,
          auto_fertilizing: true,
        },
        {
          id: 3,
          name: "Lahan 3",
          size: 3,
          crop_type: "Kedelai",
          auto_watering: true,
          auto_fertilizing: true,
        },
      ]);
    }
  };

  const fetchStatistics = async () => {
    setLoading(true);
    try {
      const response = await statisticsService.get(selectedLand.id, activeTab);
      setStatistics(response.data.data);
    } catch (error) {
      console.error("Error fetching statistics:", error);
      const generateDummyData = () => {
        const labels =
          activeTab === "daily"
            ? ["06:00", "09:00", "12:00", "15:00", "18:00", "21:00"]
            : activeTab === "weekly"
            ? ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]
            : ["Minggu 1", "Minggu 2", "Minggu 3", "Minggu 4"];

        return {
          labels,
          npk: {
            nitrogen: labels.map(() => Math.floor(Math.random() * 30) + 20),
            phosphor: labels.map(() => Math.floor(Math.random() * 15) + 15),
            kalium: labels.map(() => Math.floor(Math.random() * 30) + 30),
          },
          soil_temperature: labels.map(
            () => Math.floor(Math.random() * 10) + 20
          ),
          soil_ph: labels.map(() => (Math.random() * 2 + 6).toFixed(1)),
          soil_moisture: labels.map(() => Math.floor(Math.random() * 40) + 30),
          env_temperature: labels.map(
            () => Math.floor(Math.random() * 10) + 25
          ),
          env_humidity: labels.map(() => Math.floor(Math.random() * 30) + 50),
          averages: {
            soil_temperature: 25,
            soil_moisture: 45,
            env_temperature: 28,
            env_humidity: 65,
          },
        };
      };
      setStatistics(generateDummyData());
    } finally {
      setLoading(false);
    }
  };

  const fetchWeather = async () => {
    try {
      const response = await statisticsService.getWeather();
      setWeather(response.data.data);
    } catch (error) {
      console.error("Error fetching weather:", error);
      setWeather({
        date: new Date().toLocaleDateString("id-ID", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
        today: { icon: "☀️", condition: "Cerah", temperature: 28, rain: 0 },
        weekly: [
          {
            day: "Sen",
            icon: "☀️",
            condition: "Cerah",
            temperature: 28,
            rain: 0,
          },
          {
            day: "Sel",
            icon: "⛅",
            condition: "Berawan",
            temperature: 27,
            rain: 2,
          },
          {
            day: "Rab",
            icon: "🌧️",
            condition: "Hujan",
            temperature: 25,
            rain: 15,
          },
          {
            day: "Kam",
            icon: "⛅",
            condition: "Berawan",
            temperature: 26,
            rain: 5,
          },
          {
            day: "Jum",
            icon: "☀️",
            condition: "Cerah",
            temperature: 29,
            rain: 0,
          },
          {
            day: "Sab",
            icon: "☀️",
            condition: "Cerah",
            temperature: 30,
            rain: 0,
          },
          {
            day: "Min",
            icon: "⛅",
            condition: "Berawan",
            temperature: 28,
            rain: 3,
          },
        ],
      });
    }
  };

  const handleToggleWatering = async () => {
    if (selectedLand.id === "all") return;
    try {
      await landService.toggleWatering(selectedLand.id);
      setSelectedLand((prev) => ({
        ...prev,
        auto_watering: !prev.auto_watering,
      }));
      setLands((prev) =>
        prev.map((l) =>
          l.id === selectedLand.id
            ? { ...l, auto_watering: !l.auto_watering }
            : l
        )
      );
    } catch (error) {
      setSelectedLand((prev) => ({
        ...prev,
        auto_watering: !prev.auto_watering,
      }));
    }
  };

  const handleToggleFertilizing = async () => {
    if (selectedLand.id === "all") return;
    try {
      await landService.toggleFertilizing(selectedLand.id);
      setSelectedLand((prev) => ({
        ...prev,
        auto_fertilizing: !prev.auto_fertilizing,
      }));
      setLands((prev) =>
        prev.map((l) =>
          l.id === selectedLand.id
            ? { ...l, auto_fertilizing: !l.auto_fertilizing }
            : l
        )
      );
    } catch (error) {
      setSelectedLand((prev) => ({
        ...prev,
        auto_fertilizing: !prev.auto_fertilizing,
      }));
    }
  };

  const handleEditSave = async () => {
    if (selectedLand.id === "all") return;
    try {
      await landService.update(selectedLand.id, {
        name: editFormData.name,
        crop_type: editFormData.crop_type,
        size: parseFloat(editFormData.size),
      });
      setSelectedLand((prev) => ({
        ...prev,
        name: editFormData.name,
        crop_type: editFormData.crop_type,
        size: parseFloat(editFormData.size),
      }));
      setLands((prev) =>
        prev.map((l) =>
          l.id === selectedLand.id
            ? {
                ...l,
                name: editFormData.name,
                crop_type: editFormData.crop_type,
                size: parseFloat(editFormData.size),
              }
            : l
        )
      );
    } catch (error) {
      setSelectedLand((prev) => ({
        ...prev,
        name: editFormData.name,
        crop_type: editFormData.crop_type,
        size: parseFloat(editFormData.size),
      }));
    }
    setIsEditDialogOpen(false);
  };

  const handleDelete = async () => {
    if (selectedLand.id === "all") return;
    try {
      await landService.delete(selectedLand.id);
    } catch (error) {
      console.error("Error deleting land:", error);
    }
    setIsDeleteDialogOpen(false);
    setLands((prev) => prev.filter((l) => l.id !== selectedLand.id));
    setSelectedLand({ id: "all", name: "Semua Lahan" });
  };

  const openSensorDialog = () => {
    setSensorDialogStep(1);
    setIsSensorDialogOpen(true);
  };

  const closeSensorDialog = () => {
    setIsSensorDialogOpen(false);
    setSensorDialogStep(1);
  };

  const formatChartData = (labels, ...datasets) => {
    return labels.map((label, index) => {
      const item = { name: label };
      datasets.forEach(({ key, data }) => {
        item[key] = data[index];
      });
      return item;
    });
  };

  if (loading || !statistics) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-900"></div>
      </div>
    );
  }

  const npkData = formatChartData(
    statistics.labels,
    { key: "nitrogen", data: statistics.npk.nitrogen },
    { key: "phosphor", data: statistics.npk.phosphor },
    { key: "kalium", data: statistics.npk.kalium }
  );

  const soilTempData = formatChartData(statistics.labels, {
    key: "value",
    data: statistics.soil_temperature,
  });

  const soilPhData = formatChartData(statistics.labels, {
    key: "value",
    data: statistics.soil_ph,
  });

  const soilMoistureData = formatChartData(statistics.labels, {
    key: "value",
    data: statistics.soil_moisture,
  });

  const envTempData = formatChartData(statistics.labels, {
    key: "value",
    data: statistics.env_temperature,
  });

  const envHumidityData = formatChartData(statistics.labels, {
    key: "value",
    data: statistics.env_humidity,
  });

  const isSpecificLand = selectedLand.id !== "all";

  const renderCharts = () => (
    <>
      <ChartCard title="Grafik NPK (Natrium, Phospor, Kalium)">
        <ResponsiveContainer width="100%" height={250} className="pe-5">
          <LineChart data={npkData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip />
            <Legend wrapperStyle={{ fontSize: 10 }} />
            <Line
              type="monotone"
              dataKey="nitrogen"
              stroke="#14532d"
              name="Nitrogen"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="phosphor"
              stroke="#60a5fa"
              name="Phospor"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="kalium"
              stroke="#fbbf24"
              name="Kalium"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="px-4 pb-4 text-xs text-green-900">
          <p className="font-normal">Zona ideal untuk:</p>
          <p>Nitrogen (20-50 ppm)</p>
          <p>Phospor (15-30 ppm)</p>
          <p>Kalium (30-60 ppm)</p>
        </div>
      </ChartCard>

      <ChartCard title="Grafik Suhu Tanah">
        <ResponsiveContainer width="100%" height={250} className="pe-5">
          <AreaChart data={soilTempData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} unit="°C" />
            <Tooltip formatter={(value) => [`${value}°C`, "Suhu"]} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#14532d"
              fill="#bbf7d0"
              fillOpacity={0.5}
              strokeWidth={2}
              dot={{ r: 3, fill: "#14532d" }}
            />
          </AreaChart>
        </ResponsiveContainer>
        <div className="px-4 pb-4 text-green-900">
          <p className="text-xs">Rata-rata suhu tanah hari ini:</p>
          <p className="text-2xl font-bold">
            {statistics.averages.soil_temperature}°C
          </p>
        </div>
      </ChartCard>

      <ChartCard title="Grafik pH Tanah">
        <ResponsiveContainer width="100%" height={250} className="pe-5">
          <BarChart data={soilPhData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} domain={[0, 14]} />
            <Tooltip formatter={(value) => [value, "pH"]} />
            <Bar dataKey="value" fill="#86efac" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Grafik Kelembapan Tanah">
        <ResponsiveContainer width="100%" height={250} className="pe-5">
          <BarChart data={soilMoistureData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} unit="%" />
            <Tooltip formatter={(value) => [`${value}%`, "Kelembapan"]} />
            <Bar dataKey="value" fill="#86efac" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="px-4 pb-4 text-green-900">
          <p className="text-xs">Rata-rata kelembapan tanah hari ini:</p>
          <p className="text-2xl font-bold">
            {statistics.averages.soil_moisture}%
          </p>
        </div>
      </ChartCard>

      <ChartCard title="Grafik Suhu Lingkungan">
        <ResponsiveContainer width="100%" height={250} className="pe-5">
          <AreaChart data={envTempData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} unit="°C" />
            <Tooltip formatter={(value) => [`${value}°C`, "Suhu"]} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#14532d"
              fill="#bbf7d0"
              fillOpacity={0.5}
              strokeWidth={2}
              dot={{ r: 3, fill: "#14532d" }}
            />
          </AreaChart>
        </ResponsiveContainer>
        <div className="px-4 pb-4 text-green-900">
          <p className="text-xs">Rata-rata suhu lingkungan hari ini:</p>
          <p className="text-2xl font-bold">
            {statistics.averages.env_temperature}°C
          </p>
        </div>
      </ChartCard>

      <ChartCard title="Grafik Kelembapan Lingkungan">
        <ResponsiveContainer width="100%" height={250} className="pe-5">
          <BarChart data={envHumidityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} unit="%" />
            <Tooltip formatter={(value) => [`${value}%`, "Kelembapan"]} />
            <Bar dataKey="value" fill="#86efac" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="px-4 pb-4 text-green-900">
          <p className="text-xs">Rata-rata kelembapan lingkungan hari ini:</p>
          <p className="text-2xl font-bold">
            {statistics.averages.env_humidity}%
          </p>
        </div>
      </ChartCard>
    </>
  );

  return (
    <div className="min-h-full bg-[#F4FAF4] pb-24">
      {isSpecificLand ? (
        <>
          <div className="bg-white p-4 flex items-center gap-4 border-b">
            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                setSelectedLand({ id: "all", name: "Semua Lahan" })
              }
              className="hover:bg-gray-100"
            >
              <ArrowLeft className="w-6 h-6 text-black" />
            </Button>
            <h1 className="text-black text-lg font-semibold flex-1">
              {selectedLand.name}
            </h1>
            <Select
              value={selectedLand.id.toString()}
              onValueChange={(value) => {
                const land = lands.find((l) => l.id.toString() === value);
                if (land) setSelectedLand(land);
              }}

            >
              <SelectTrigger className="w-auto h-8 rounded-full border-green-900 bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white">
                {lands.map((land) => (
                  <SelectItem key={land.id} value={land.id.toString()}>
                    {land.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between">
              <div className="flex flex-col">
                <span className="text-black text-sm">
                  Luas: {selectedLand.size || 0} Ha
                </span>
                <span className="text-black text-sm">
                  Tanaman: {selectedLand.crop_type || "-"}
                </span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full w-10 h-10 border-green-900"
                  onClick={() => setIsEditDialogOpen(true)}
                >
                  <Pencil className="w-5 h-5 text-green-900" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full w-10 h-10 border-red-500"
                  onClick={() => setIsDeleteDialogOpen(true)}
                >
                  <Trash2 className="w-5 h-5 text-red-500" />
                </Button>
              </div>
            </div>

            <Button
              onClick={openSensorDialog}
              className="w-full bg-green-900 p-8 rounded-lg flex justify-center items-center gap-3"
            >
              <div className="h-5 w-5 flex items-center justify-center bg-white rounded-full">
                <Plus className="w-5 h-5 text-green-900" />
              </div>
              <p>Tambah Sensor</p>
            </Button>

            <div className="w-full bg-white rounded-[10px] border border-green-900 p-4">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2.5">
                  <Droplets className="w-7 h-7 text-blue-400" />
                  <span className="text-black text-base font-semibold font-['Poppins']">
                    Penyiraman Otomatis
                  </span>
                </div>
                <Switch
                  checked={selectedLand.auto_watering || false}
                  onCheckedChange={handleToggleWatering}
                />
              </div>
              <div className="bg-white rounded-[20px] flex flex-col gap-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-black text-sm font-semibold font-['Poppins']">
                    Jadwal
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full bg-neutral-400/25"
                  >
                    <Plus className="w-4 h-4 text-black" />
                  </Button>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-white rounded-[20px] border border-neutral-400 p-2.5">
                    <span className="text-neutral-400 text-[10px] font-normal font-['Poppins']">
                      Dari
                    </span>
                    <p className="text-black text-sm font-medium font-['Poppins']">
                      07 : 30 AM
                    </p>
                  </div>
                  <div className="w-10 h-px bg-black" />
                  <div className="flex-1 bg-white rounded-[20px] border border-neutral-400 p-2.5">
                    <span className="text-neutral-400 text-[10px] font-normal font-['Poppins']">
                      Sampai
                    </span>
                    <p className="text-black text-sm font-medium font-['Poppins']">
                      05 : 45 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full bg-white rounded-[10px] border border-green-900 p-4">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2.5">
                  <Leaf className="w-7 h-7 text-amber-700" />
                  <span className="text-black text-base font-semibold font-['Poppins']">
                    Pemupukan Otomatis
                  </span>
                </div>
                <Switch
                  checked={selectedLand.auto_fertilizing || false}
                  onCheckedChange={handleToggleFertilizing}
                />
              </div>
              <div className="bg-white rounded-[20px] flex flex-col gap-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-black text-sm font-semibold font-['Poppins']">
                    Jadwal
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full bg-neutral-400/25"
                  >
                    <Plus className="w-4 h-4 text-black" />
                  </Button>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-white rounded-[20px] border border-neutral-400 p-2.5">
                    <span className="text-neutral-400 text-[10px] font-normal font-['Poppins']">
                      Dari
                    </span>
                    <p className="text-black text-sm font-medium font-['Poppins']">
                      07 : 30 AM
                    </p>
                  </div>
                  <div className="w-10 h-px bg-black" />
                  <div className="flex-1 bg-white rounded-[20px] border border-neutral-400 p-2.5">
                    <span className="text-neutral-400 text-[10px] font-normal font-['Poppins']">
                      Sampai
                    </span>
                    <p className="text-black text-sm font-medium font-['Poppins']">
                      03 : 30 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex">
                {tabs.map((tab, index) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 py-2 text-sm font-semibold font-['Poppins'] border border-green-900 ${
                      activeTab === tab.id
                        ? "bg-green-900 text-white"
                        : "bg-white text-green-900"
                    } ${index === 0 ? "rounded-l-lg" : ""} ${
                      index === tabs.length - 1 ? "rounded-r-lg" : ""
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              {renderCharts()}
            </div>
          </div>
        </>
      ) : (
        <div className="p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold font-['Poppins'] text-black">
              Statistic
            </h1>
            <Select
              value={selectedLand.id.toString()}
              onValueChange={(value) => {
                const land = lands.find((l) => l.id.toString() === value);
                if (land) setSelectedLand(land);
              }}
            >
              <SelectTrigger className="w-auto h-8 rounded-full border-none bg-white p-0">
              <img src="./filter.png" /> 
              </SelectTrigger>
              <SelectContent className="bg-white">
                {lands.map((land) => (
                  <SelectItem key={land.id} value={land.id.toString()}>
                    {land.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 text-sm font-semibold font-['Poppins'] border border-green-900 ${
                  activeTab === tab.id
                    ? "bg-green-900 text-white"
                    : "bg-white text-green-900"
                } ${index === 0 ? "rounded-l-xs" : ""} ${
                  index === tabs.length - 1 ? "rounded-r-xs" : ""
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {renderCharts()}
            {activeTab === "daily" && weather && (
              <WeatherCard weather={weather} />
            )}
          </div>
        </div>
      )}

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="w-[90%] max-w-[390px] rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl">Edit Lahan</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="edit-name">Nama Lahan</Label>
              <Input
                id="edit-name"
                placeholder="Masukkan nama lahan"
                value={editFormData.name}
                onChange={(e) =>
                  setEditFormData({ ...editFormData, name: e.target.value })
                }
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="edit-crop">Jenis Tanaman</Label>
              <Input
                id="edit-crop"
                placeholder="Masukkan jenis tanaman"
                value={editFormData.crop_type}
                onChange={(e) =>
                  setEditFormData({
                    ...editFormData,
                    crop_type: e.target.value,
                  })
                }
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="edit-size">Luas Lahan (Ha)</Label>
              <Input
                id="edit-size"
                type="number"
                placeholder="Masukkan luas lahan"
                value={editFormData.size}
                onChange={(e) =>
                  setEditFormData({ ...editFormData, size: e.target.value })
                }
              />
            </div>
          </div>
          <div className="flex gap-3">
            <Button
              variant="ghost"
              className="flex-1 text-green-900"
              onClick={() => setIsEditDialogOpen(false)}
            >
              Batal
            </Button>
            <Button
              className="flex-1 bg-green-900 text-white"
              onClick={handleEditSave}
              disabled={
                !editFormData.name ||
                !editFormData.crop_type ||
                !editFormData.size
              }
            >
              Simpan
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent
          showClose={false}
          className="w-[90%] max-w-[320px] rounded-2xl p-6"
        >
          <div className="flex flex-col items-center gap-4">
            <p className="text-center text-black font-medium">
              Apakah kamu yakin ingin menghapus {selectedLand.name}?
            </p>
            <div className="flex flex-col gap-2 w-full">
              <Button
                className="w-full bg-green-900 text-white"
                onClick={handleDelete}
              >
                Hapus
              </Button>
              <Button
                variant="ghost"
                className="w-full"
                onClick={() => setIsDeleteDialogOpen(false)}
              >
                Batal
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={isSensorDialogOpen && sensorDialogStep === 1}
        onOpenChange={(open) => !open && closeSensorDialog()}
      >
        <DialogContent className="fixed bottom-0 left-0 right-0 h-[50vh] max-w-[390px] mx-auto rounded-t-3xl data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom">
          <DialogHeader className="pt-6 px-6 text-center">
            <DialogTitle className="text-xl">
              Sambungkan Perangkat Sensor
            </DialogTitle>
            <p className="text-base mt-2 text-muted-foreground">Pindai Kode</p>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center gap-6 px-6 py-4 flex-1">
            <div className="w-40 h-40 bg-gray-100 rounded-xl flex items-center justify-center border-2 border-dashed border-green-900/30">
              <QrCode className="w-24 h-24 text-green-900/50" />
            </div>
            <Button
              className="bg-green-900 gap-2"
              onClick={() => setSensorDialogStep(2)}
            >
              <QrCode className="w-5 h-5" />
              Pindai QR Code
            </Button>
          </div>
          <div className="flex gap-3 px-6 pb-6">
            <Button
              variant="outline"
              className="flex-1"
              onClick={closeSensorDialog}
            >
              Batal
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={isSensorDialogOpen && sensorDialogStep === 2}
        onOpenChange={(open) => !open && closeSensorDialog()}
      >
        <DialogContent className="fixed bottom-0 left-0 right-0 h-[50vh] max-w-[390px] mx-auto rounded-t-3xl data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom">
          <DialogHeader className="pt-6 px-6 text-center">
            <DialogTitle className="text-xl">
              ESP32-{selectedLand.name}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center gap-6 px-6 py-4 flex-1">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
              <Scan className="w-12 h-12 text-green-900" />
            </div>
            <Button
              className="bg-green-900 w-full"
              onClick={() => setSensorDialogStep(3)}
            >
              Sambungkan Perangkat Sensor
            </Button>
          </div>
          <div className="flex gap-3 px-6 pb-6">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setSensorDialogStep(1)}
            >
              Kembali
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={isSensorDialogOpen && sensorDialogStep === 3}
        onOpenChange={(open) => !open && closeSensorDialog()}
      >
        <DialogContent
          showClose={false}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] rounded-2xl p-6"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <svg
                className="w-10 h-10 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <p className="text-center text-green-900 font-semibold">
              Sensor berhasil ditambahkan
            </p>
            <Button className="w-full bg-green-900" onClick={closeSensorDialog}>
              Selesai
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
      <div className="py-3 px-4 bg-white">
        <h3 className="text-base font-semibold font-['Poppins'] text-green-900 text-center">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

function WeatherCard({ weather }) {
  const today = weather.today;

  return (
    <div className="bg-blue-400 rounded-3xl p-4 text-white">
      <div className="flex justify-between mb-4">
        {weather.weekly.map((day) => (
          <div key={day.day} className="flex flex-col items-center">
            <span className="text-2xl">{day.icon}</span>
            <div className="text-[8px] text-center mt-1">
              <p>{day.condition}</p>
              <p>{day.temperature}°C</p>
              <p>{day.rain} mm</p>
            </div>
            <div className="w-px h-8 bg-white/50 mt-2" />
            <span className="text-xs mt-2">{day.day}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-white/30 pt-4">
        <p className="text-sm">Cuaca hari ini:</p>
        <div className="flex items-center gap-4 mt-2">
          <span className="text-5xl">{today.icon}</span>
          <div>
            <p className="text-xs">{weather.date}</p>
            <p className="text-lg font-semibold">
              {today.condition}, {today.temperature}°C, {today.rain} mm
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Statistics;
