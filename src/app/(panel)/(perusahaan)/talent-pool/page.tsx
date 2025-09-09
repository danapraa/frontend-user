"use client";
import React, { useState, useMemo } from "react";
import { Search, MapPin, User, Send, Eye, X } from "lucide-react";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import Link from "next/link";

const TalentPool = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDisability, setSelectedDisability] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("");

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [selectedTalent, setSelectedTalent] = useState<any>(null);
  const [selectedPosition, setSelectedPosition] = useState("");
  const [minSalary, setMinSalary] = useState("");
  const [maxSalary, setMaxSalary] = useState("");

  // Data posisi pekerjaan
  const jobPositions = [
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "UI/UX Designer",
    "Graphic Designer",
    "Data Entry",
    "Customer Service",
    "Content Writer",
    "Social Media Specialist",
    "IT Support",
    "Accounting",
    "Admin",
    "Marketing",
    "SEO Specialist",
  ];

  // Data dummy untuk talent pool
  const talents = [
    {
      id: 1,
      name: "Ahmad Rizki",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      location: "Surabaya, Jawa Timur",
      disabilityType: "Tunarungu",
      disabilityLevel: "Ringan",
      skills: ["Web Developer", "JavaScript", "React"],
      experience: "3 tahun",
    },
    {
      id: 2,
      name: "Sari Indrawati",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      location: "Surabaya, Jawa Timur",
      disabilityType: "Tunanetra",
      disabilityLevel: "Sedang",
      skills: ["Customer Service", "Data Entry", "Microsoft Office"],
      experience: "2 tahun",
    },
    {
      id: 3,
      name: "Budi Santoso",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      location: "Surabaya, Jawa Timur",
      disabilityType: "Tunadaksa",
      disabilityLevel: "Ringan",
      skills: ["Graphic Design", "Adobe Photoshop", "Illustrator"],
      experience: "5 tahun",
    },
    {
      id: 4,
      name: "Maya Putri",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      location: "Surabaya, Jawa Timur",
      disabilityType: "Tunarungu",
      disabilityLevel: "Berat",
      skills: ["Accounting", "Excel", "Financial Analysis"],
      experience: "4 tahun",
    },
    {
      id: 5,
      name: "Doni Prasetyo",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      location: "Surabaya, Jawa Timur",
      disabilityType: "Tunagrahita",
      disabilityLevel: "Ringan",
      skills: ["Data Entry", "Filing", "Basic Computer"],
      experience: "1 tahun",
    },
    {
      id: 6,
      name: "Rina Kusuma",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      location: "Surabaya, Jawa Timur",
      disabilityType: "Tunanetra",
      disabilityLevel: "Ringan",
      skills: ["Content Writing", "SEO", "Social Media"],
      experience: "3 tahun",
    },
    {
      id: 7,
      name: "Agus Setiawan",
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face",
      location: "Surabaya, Jawa Timur",
      disabilityType: "Tunadaksa",
      disabilityLevel: "Sedang",
      skills: ["IT Support", "Hardware", "Networking"],
      experience: "6 tahun",
    },
    {
      id: 8,
      name: "Lisa Andriani",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      location: "Surabaya, Jawa Timur",
      disabilityType: "Tunarungu",
      disabilityLevel: "Sedang",
      skills: ["UI/UX Design", "Figma", "Adobe XD"],
      experience: "4 tahun",
    },
  ];

  const disabilityTypes = [
    "Tunarungu",
    "Tunanetra",
    "Tunadaksa",
    "Tunagrahita",
  ];
  const disabilityLevels = ["Ringan", "Sedang", "Berat"];

  // Filter talents berdasarkan pencarian
  const filteredTalents = useMemo(() => {
    return talents.filter((talent) => {
      const matchesSearch =
        talent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        talent.skills.some((skill) =>
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        );
      const matchesDisability =
        selectedDisability === "" ||
        talent.disabilityType === selectedDisability;
      const matchesLevel =
        selectedLevel === "" || talent.disabilityLevel === selectedLevel;

      return matchesSearch && matchesDisability && matchesLevel;
    });
  }, [searchTerm, selectedDisability, selectedLevel, talents]);

  const getDisabilityColor = (type: any) => {
    const colors: any = {
      Tunarungu:
        "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      Tunanetra:
        "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      Tunadaksa:
        "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
      Tunagrahita:
        "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    };
    return (
      colors[type] ||
      "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
    );
  };

  const getLevelColor = (level: any) => {
    const colors: any = {
      Ringan:
        "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      Sedang:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      Berat: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    };
    return (
      colors[level] ||
      "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
    );
  };

  // Format number with thousand separators
  const formatNumber = (value: string) => {
    const numericValue = value.replace(/\D/g, "");
    return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  // Handle modal functions
  const openModal = (talent: any) => {
    setSelectedTalent(talent);
    setShowModal(true);
    setSelectedPosition("");
    setMinSalary("");
    setMaxSalary("");
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedTalent(null);
    setSelectedPosition("");
    setMinSalary("");
    setMaxSalary("");
  };

  const handleSendInvitation = () => {
    if (!selectedPosition) {
      alert("Silakan pilih posisi pekerjaan terlebih dahulu!");
      return;
    }

    // Validation for salary range
    if (minSalary && maxSalary) {
      const min = parseInt(minSalary.replace(/\./g, ""));
      const max = parseInt(maxSalary.replace(/\./g, ""));
      if (min > max) {
        alert("Gaji minimal tidak boleh lebih besar dari gaji maksimal!");
        return;
      }
    }

    // Simulasi pengiriman undangan
    const salaryRange =
      minSalary || maxSalary
        ? `Rp ${minSalary || "0"} - Rp ${maxSalary || "tidak terbatas"}`
        : "Belum ditentukan";

    const invitationData = {
      talentId: selectedTalent.id,
      talentName: selectedTalent.name,
      position: selectedPosition,
      salaryRange: salaryRange,
    };

    console.log("Undangan dikirim:", invitationData);
    alert(
      `Undangan berhasil dikirim ke ${selectedTalent.name} untuk posisi ${selectedPosition}!`
    );

    closeModal();
  };

  return (
    <div className="dark:bg-gray-900 min-h-screen">
      <PageBreadcrumb pageTitle="Talent Pool" />

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 rounded-xl dark:border-gray-700">
          <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Talent Pool Disabilitas
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mt-1">
                  Temukan talenta terbaik dari penyandang disabilitas
                </p>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>{filteredTalents.length} Talent Tersedia</span>
                </div>

                <div className="mt-3">
                  <Link
                    href={"/talent-pool/tracking"}
                    className="text-white bg-purple-600 hover:bg-purple-700 inline-block px-4 py-2 rounded-md transition-colors duration-200"
                  >
                    Tracking Proses
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full mx-auto py-8">
          {/* Search and Filter Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-8 border border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search Bar */}
              <div className="md:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Cari berdasarkan nama atau keahlian..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Disability Type Filter */}
              <div>
                <select
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  value={selectedDisability}
                  onChange={(e) => setSelectedDisability(e.target.value)}
                >
                  <option value="">Semua Jenis Disabilitas</option>
                  {disabilityTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Disability Level Filter */}
              <div>
                <select
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                >
                  <option value="">Semua Tingkat</option>
                  {disabilityLevels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results */}
          {filteredTalents.length === 0 ? (
            <div className="text-center py-12">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-8 border border-gray-200 dark:border-gray-700">
                <User className="mx-auto w-12 h-12 text-gray-400 dark:text-gray-500 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  Tidak ada talent ditemukan
                </h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Coba ubah kata kunci pencarian atau filter yang digunakan
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTalents.map((talent) => (
                <div
                  key={talent.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200"
                >
                  <div className="p-6">
                    {/* Avatar and Basic Info */}
                    <div className="flex items-center space-x-4 mb-4">
                      <img
                        src={talent.avatar}
                        alt={talent.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {talent.name}
                        </h3>
                        <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm">
                          <MapPin className="w-4 h-4 mr-1" />
                          {talent.location}
                        </div>
                      </div>
                    </div>

                    {/* Disability Info */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${getDisabilityColor(
                            talent.disabilityType
                          )}`}
                        >
                          {talent.disabilityType}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${getLevelColor(
                            talent.disabilityLevel
                          )}`}
                        >
                          {talent.disabilityLevel}
                        </span>
                      </div>
                    </div>

                    {/* Skills */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Keahlian:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {talent.skills.map((skill: string) => (
                          <span
                            key={skill}
                            className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Experience */}
                    <div className="mb-6">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Pengalaman:{" "}
                        <span className="font-medium text-gray-900 dark:text-white">
                          {talent.experience}
                        </span>
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      <button className="flex-1 flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                        <Eye className="w-4 h-4 mr-2" />
                        Profile
                      </button>
                      <button
                        onClick={() => openModal(talent)}
                        className="flex-2 flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
                      >
                        <Send className="w-4 h-4 mr-2" />
                        Kirim Undangan
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Kirim Undangan */}
        {showModal && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center p-4 z-99999">
            <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Kirim Undangan Kerja
                </h2>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {selectedTalent && (
                <>
                  {/* Talent Info */}
                  <div className="flex items-center space-x-3 mb-6 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <img
                      src={selectedTalent.avatar}
                      alt={selectedTalent.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {selectedTalent.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {selectedTalent.location}
                      </p>
                    </div>
                  </div>

                  {/* Form */}
                  <div className="space-y-4">
                    {/* Posisi Pekerjaan */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Posisi Pekerjaan <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={selectedPosition}
                        onChange={(e) => setSelectedPosition(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        required
                      >
                        <option value="">Pilih posisi pekerjaan...</option>
                        {jobPositions.map((position) => (
                          <option key={position} value={position}>
                            {position}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Range Gaji */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Range Gaji (Opsional)
                      </label>

                      {/* Gaji Minimal */}
                      <div className="mb-3">
                        <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                          Gaji Minimal
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400">
                            Rp
                          </span>
                          <input
                            type="text"
                            placeholder="0"
                            value={minSalary}
                            onChange={(e) =>
                              setMinSalary(formatNumber(e.target.value))
                            }
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                          />
                        </div>
                      </div>

                      {/* Gaji Maksimal */}
                      <div className="mb-3">
                        <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
                          Gaji Maksimal
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400">
                            Rp
                          </span>
                          <input
                            type="text"
                            placeholder="0"
                            value={maxSalary}
                            onChange={(e) =>
                              setMaxSalary(formatNumber(e.target.value))
                            }
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                          />
                        </div>
                      </div>

                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Kosongkan jika akan dibahas kemudian. Gaji minimal tidak
                        boleh lebih besar dari gaji maksimal.
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3 mt-6 pt-4 border-t border-gray-200 dark:border-gray-600">
                    <button
                      onClick={closeModal}
                      className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                    >
                      Batal
                    </button>
                    <button
                      onClick={handleSendInvitation}
                      className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
                    >
                      Kirim Undangan
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TalentPool;
