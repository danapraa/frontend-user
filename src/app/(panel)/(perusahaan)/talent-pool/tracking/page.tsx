"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  Filter,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Building2,
  MapPin,
  Calendar,
  DollarSign,
  Heart,
  Loader2,
  AlertTriangle,
  RefreshCw,
  FileText,
  Send,
  AlertCircle,
  Award,
  MessageSquare,
  PartyPopper,
  Star,
  User,
  Mail,
  Phone,
  Edit3,
  ChevronRight,
  UserCheck,
} from "lucide-react";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import Link from "next/link";

// Type definitions
interface TalentUser {
  id: number;
  name: string;
  email: string;
  phone?: string;
  avatar: string;
  location: string;
  created_at: string;
  updated_at: string;
}

interface DisabilitasProfile {
  id: number;
  kategori_disabilitas: string;
  tingkat_disabilitas: string;
  deskripsi?: string;
}

interface TalentProfile {
  id: number;
  user_id: number;
  skills: string[];
  experience_years: number;
  education: string;
  portfolio_url?: string;
  cv_url?: string;
  summary?: string;
  availability: "available" | "not_available";
  expected_salary?: string;
  disabilitas: DisabilitasProfile[];
  user: TalentUser;
  created_at: string;
  updated_at: string;
}

interface Invitation {
  id: number;
  talent_profile_id: number;
  company_id: number;
  position_title: string;
  job_description: string;
  salary_offer?: string;
  status:
    | "menunggu"
    | "diterima"
    | "ditolak"
    | "wawancara"
    | "hired"
    | "cancelled";
  message?: string;
  interview_date?: string;
  interview_notes?: string;
  sent_at: string;
  responded_at?: string;
  interview_scheduled_at?: string;
  hired_at?: string;
  cancelled_at?: string;
  talent_profile: TalentProfile;
  created_at: string;
  updated_at: string;
}

type StatusFilter =
  | "all"
  | "menunggu"
  | "diterima"
  | "ditolak"
  | "wawancara"
  | "hired"
  | "cancelled";

// Dummy data
const dummyInvitations: Invitation[] = [
  {
    id: 1,
    talent_profile_id: 1,
    company_id: 1,
    position_title: "Frontend Developer",
    job_description:
      "Mengembangkan antarmuka pengguna menggunakan React.js dan TypeScript. Bertanggung jawab untuk membuat komponen yang responsif dan user-friendly.",
    salary_offer: "Rp 12,000,000 - 15,000,000",
    status: "menunggu",
    sent_at: "2025-01-05T10:30:00Z",
    created_at: "2025-01-05T10:30:00Z",
    updated_at: "2025-01-05T10:30:00Z",
    talent_profile: {
      id: 1,
      user_id: 1,
      skills: ["React.js", "TypeScript", "JavaScript", "CSS", "HTML"],
      experience_years: 3,
      education: "S1 Teknik Informatika",
      availability: "available",
      expected_salary: "Rp 10,000,000 - 14,000,000",
      disabilitas: [],
      user: {
        id: 1,
        name: "Ahmad Rizki",
        email: "ahmad.rizki@email.com",
        phone: "+62 812-3456-7890",
        avatar: "",
        location: "Jakarta, Indonesia",
        created_at: "2024-12-01T00:00:00Z",
        updated_at: "2025-01-05T10:30:00Z",
      },
      created_at: "2024-12-01T00:00:00Z",
      updated_at: "2025-01-05T10:30:00Z",
    },
  },
  {
    id: 2,
    talent_profile_id: 2,
    company_id: 1,
    position_title: "UI/UX Designer",
    job_description:
      "Merancang pengalaman pengguna yang intuitif dan menarik. Membuat wireframe, prototype, dan design system untuk produk digital.",
    salary_offer: "Rp 8,000,000 - 12,000,000",
    status: "diterima",
    sent_at: "2025-01-03T14:20:00Z",
    responded_at: "2025-01-04T09:15:00Z",
    created_at: "2025-01-03T14:20:00Z",
    updated_at: "2025-01-04T09:15:00Z",
    talent_profile: {
      id: 2,
      user_id: 2,
      skills: ["Figma", "Adobe XD", "Sketch", "User Research", "Prototyping"],
      experience_years: 2,
      education: "S1 Desain Komunikasi Visual",
      availability: "available",
      expected_salary: "Rp 7,000,000 - 11,000,000",
      disabilitas: [
        {
          id: 1,
          kategori_disabilitas: "Disabilitas Fisik",
          tingkat_disabilitas: "Ringan",
          deskripsi: "Gangguan pendengaran ringan",
        },
      ],
      user: {
        id: 2,
        name: "Sari Dewi",
        email: "sari.dewi@email.com",
        phone: "+62 813-9876-5432",
        avatar: "",
        location: "Bandung, Indonesia",
        created_at: "2024-11-15T00:00:00Z",
        updated_at: "2025-01-04T09:15:00Z",
      },
      created_at: "2024-11-15T00:00:00Z",
      updated_at: "2025-01-04T09:15:00Z",
    },
  },
  {
    id: 3,
    talent_profile_id: 3,
    company_id: 1,
    position_title: "Backend Developer",
    job_description:
      "Mengembangkan dan memelihara server-side logic menggunakan Node.js dan Express. Mengelola database dan API untuk mendukung aplikasi web.",
    salary_offer: "Rp 14,000,000 - 18,000,000",
    status: "wawancara",
    sent_at: "2025-01-01T16:45:00Z",
    responded_at: "2025-01-02T11:30:00Z",
    interview_scheduled_at: "2025-01-06T13:00:00Z",
    created_at: "2025-01-01T16:45:00Z",
    updated_at: "2025-01-05T13:00:00Z",
    talent_profile: {
      id: 3,
      user_id: 3,
      skills: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "Docker"],
      experience_years: 4,
      education: "S1 Sistem Informasi",
      availability: "not_available",
      expected_salary: "Rp 13,000,000 - 17,000,000",
      disabilitas: [],
      user: {
        id: 3,
        name: "Budi Santoso",
        email: "budi.santoso@email.com",
        phone: "+62 814-5555-1234",
        avatar: "",
        location: "Surabaya, Indonesia",
        created_at: "2024-10-20T00:00:00Z",
        updated_at: "2025-01-05T13:00:00Z",
      },
      created_at: "2024-10-20T00:00:00Z",
      updated_at: "2025-01-05T13:00:00Z",
    },
  },
  {
    id: 4,
    talent_profile_id: 4,
    company_id: 1,
    position_title: "Data Analyst",
    job_description:
      "Menganalisis data bisnis untuk memberikan insights yang actionable. Membuat dashboard dan laporan menggunakan tools seperti Python dan Tableau.",
    salary_offer: "Rp 10,000,000 - 14,000,000",
    status: "hired",
    sent_at: "2024-12-28T08:00:00Z",
    responded_at: "2024-12-29T10:20:00Z",
    interview_scheduled_at: "2025-01-02T14:30:00Z",
    hired_at: "2025-01-04T16:00:00Z",
    created_at: "2024-12-28T08:00:00Z",
    updated_at: "2025-01-04T16:00:00Z",
    talent_profile: {
      id: 4,
      user_id: 4,
      skills: ["Python", "SQL", "Tableau", "Excel", "Power BI"],
      experience_years: 3,
      education: "S1 Matematika",
      availability: "not_available",
      expected_salary: "Rp 9,000,000 - 13,000,000",
      disabilitas: [
        {
          id: 2,
          kategori_disabilitas: "Disabilitas Netra",
          tingkat_disabilitas: "Sedang",
          deskripsi: "Low vision",
        },
      ],
      user: {
        id: 4,
        name: "Maya Kusuma",
        email: "maya.kusuma@email.com",
        phone: "+62 815-7777-8888",
        avatar: "",
        location: "Yogyakarta, Indonesia",
        created_at: "2024-09-10T00:00:00Z",
        updated_at: "2025-01-04T16:00:00Z",
      },
      created_at: "2024-09-10T00:00:00Z",
      updated_at: "2025-01-04T16:00:00Z",
    },
  },
  {
    id: 5,
    talent_profile_id: 5,
    company_id: 1,
    position_title: "Mobile Developer",
    job_description:
      "Mengembangkan aplikasi mobile cross-platform menggunakan Flutter. Bertanggung jawab untuk performance optimization dan user experience.",
    salary_offer: "Rp 13,000,000 - 16,000,000",
    status: "ditolak",
    sent_at: "2024-12-30T11:15:00Z",
    responded_at: "2025-01-02T08:45:00Z",
    created_at: "2024-12-30T11:15:00Z",
    updated_at: "2025-01-02T08:45:00Z",
    talent_profile: {
      id: 5,
      user_id: 5,
      skills: ["Flutter", "Dart", "Firebase", "REST API", "Git"],
      experience_years: 2,
      education: "S1 Teknik Komputer",
      availability: "available",
      expected_salary: "Rp 11,000,000 - 15,000,000",
      disabilitas: [],
      user: {
        id: 5,
        name: "Eko Pratama",
        email: "eko.pratama@email.com",
        phone: "+62 816-9999-0000",
        avatar: "",
        location: "Medan, Indonesia",
        created_at: "2024-11-05T00:00:00Z",
        updated_at: "2025-01-02T08:45:00Z",
      },
      created_at: "2024-11-05T00:00:00Z",
      updated_at: "2025-01-02T08:45:00Z",
    },
  },
  {
    id: 6,
    talent_profile_id: 6,
    company_id: 1,
    position_title: "DevOps Engineer",
    job_description:
      "Mengelola infrastruktur cloud dan CI/CD pipeline. Mengoptimalkan deployment process dan monitoring sistem.",
    salary_offer: "Rp 16,000,000 - 20,000,000",
    status: "cancelled",
    sent_at: "2024-12-25T15:30:00Z",
    cancelled_at: "2025-01-03T12:00:00Z",
    created_at: "2024-12-25T15:30:00Z",
    updated_at: "2025-01-03T12:00:00Z",
    talent_profile: {
      id: 6,
      user_id: 6,
      skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "Terraform"],
      experience_years: 5,
      education: "S1 Teknik Elektro",
      availability: "not_available",
      expected_salary: "Rp 15,000,000 - 19,000,000",
      disabilitas: [
        {
          id: 2,
          kategori_disabilitas: "Disabilitas Netra",
          tingkat_disabilitas: "Sedang",
          deskripsi: "Low vision",
        },
      ],
      user: {
        id: 6,
        name: "Rini Handayani",
        email: "rini.handayani@email.com",
        phone: "+62 817-1111-2222",
        avatar: "",
        location: "Jakarta, Indonesia",
        created_at: "2024-08-15T00:00:00Z",
        updated_at: "2025-01-03T12:00:00Z",
      },
      created_at: "2024-08-15T00:00:00Z",
      updated_at: "2025-01-03T12:00:00Z",
    },
  },
];

export default function TalentTrackingPage() {
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [updatingStatus, setUpdatingStatus] = useState<number | null>(null);

  // Helper function to get user avatar URL
  const getUserAvatarUrl = (
    avatar: string | null,
    userName: string
  ): string => {
    if (avatar && avatar.trim() !== "") {
      return `${process.env.NEXT_PUBLIC_BASE_URL}/storage/${avatar}`;
    }

    const encodedName = encodeURIComponent(userName);
    return `https://ui-avatars.com/api/?name=${encodedName}&length=2&background=6366f1&color=ffffff`;
  };

  const fetchInvitations = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Use dummy data instead of API call
      setInvitations(dummyInvitations);
    } catch (err) {
      console.error("Error fetching invitations:", err);
      setError("Terjadi kesalahan saat mengambil data. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  // Update invitation status
  const updateInvitationStatus = async (
    invitationId: number,
    newStatus: Invitation["status"]
  ): Promise<void> => {
    try {
      setUpdatingStatus(invitationId);

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Update local state
      setInvitations((prev) =>
        prev.map((invitation) =>
          invitation.id === invitationId
            ? {
                ...invitation,
                status: newStatus,
                interview_scheduled_at:
                  newStatus === "wawancara"
                    ? new Date().toISOString()
                    : invitation.interview_scheduled_at,
                hired_at:
                  newStatus === "hired"
                    ? new Date().toISOString()
                    : invitation.hired_at,
                cancelled_at:
                  newStatus === "cancelled"
                    ? new Date().toISOString()
                    : invitation.cancelled_at,
              }
            : invitation
        )
      );
    } catch (err) {
      console.error("Error updating status:", err);
      setError("Gagal mengupdate status. Silakan coba lagi.");
    } finally {
      setUpdatingStatus(null);
    }
  };

  // Fetch invitations on component mount
  useEffect(() => {
    fetchInvitations();
  }, []);

  // Helper functions
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatDateTime = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Status configuration
  const statusConfig = {
    menunggu: {
      label: "Menunggu Respon",
      color:
        "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
      icon: Clock,
      bgColor: "bg-yellow-50 dark:bg-yellow-900/10",
      borderColor: "border-yellow-200 dark:border-yellow-800",
    },
    diterima: {
      label: "Diterima",
      color:
        "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
      icon: CheckCircle,
      bgColor: "bg-green-50 dark:bg-green-900/10",
      borderColor: "border-green-200 dark:border-green-800",
    },
    ditolak: {
      label: "Ditolak",
      color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
      icon: XCircle,
      bgColor: "bg-red-50 dark:bg-red-900/10",
      borderColor: "border-red-200 dark:border-red-800",
    },
    wawancara: {
      label: "Wawancara",
      color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
      icon: MessageSquare,
      bgColor: "bg-blue-50 dark:bg-blue-900/10",
      borderColor: "border-blue-200 dark:border-blue-800",
    },
    hired: {
      label: "Dipekerjakan",
      color:
        "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
      icon: UserCheck,
      bgColor: "bg-purple-50 dark:bg-purple-900/10",
      borderColor: "border-purple-200 dark:border-purple-800",
    },
    cancelled: {
      label: "Dibatalkan",
      color: "bg-gray-100 text-gray-800 dark:bg-gray-700/30 dark:text-gray-300",
      icon: XCircle,
      bgColor: "bg-gray-50 dark:bg-gray-700/10",
      borderColor: "border-gray-200 dark:border-gray-600",
    },
  };

  // Count invitations by status
  const statusCounts = useMemo(() => {
    const counts = {
      all: invitations.length,
      menunggu: 0,
      diterima: 0,
      ditolak: 0,
      wawancara: 0,
      hired: 0,
      cancelled: 0,
    };

    invitations.forEach((invitation) => {
      counts[invitation.status]++;
    });

    return counts;
  }, [invitations]);

  // Filter invitations
  const filteredInvitations = useMemo(() => {
    let filtered = invitations;

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter(
        (invitation) => invitation.status === statusFilter
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (invitation) =>
          invitation.talent_profile.user.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          invitation.position_title
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          invitation.talent_profile.skills.some((skill) =>
            skill.toLowerCase().includes(searchTerm.toLowerCase())
          ) ||
          invitation.talent_profile.user.location
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
      );
    }

    // Sort by sent date (newest first)
    return filtered.sort(
      (a, b) => new Date(b.sent_at).getTime() - new Date(a.sent_at).getTime()
    );
  }, [invitations, statusFilter, searchTerm]);

  // Invitation Card Component
  interface InvitationCardProps {
    invitation: Invitation;
  }

  const InvitationCard: React.FC<InvitationCardProps> = ({ invitation }) => {
    const { talent_profile: talent } = invitation;
    const config = statusConfig[invitation.status];
    const StatusIcon = config.icon;

    const getAvailabilityColor = (availability: string): string => {
      switch (availability) {
        case "available":
          return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";
        case "busy":
          return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300";
        case "not_available":
          return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";
        default:
          return "bg-gray-100 text-gray-800 dark:bg-gray-700/30 dark:text-gray-300";
      }
    };

    const getAvailabilityLabel = (availability: string): string => {
      switch (availability) {
        case "available":
          return "Tersedia";
        case "not_available":
          return "Tidak Tersedia";
        default:
          return "Tidak Diketahui";
      }
    };

    const canUpdateToInterview = invitation.status === "diterima";
    const canUpdateToHired = invitation.status === "wawancara";

    return (
      <div
        className={`bg-white dark:bg-gray-900 rounded-xl border-2 ${config.borderColor} p-6 hover:shadow-lg transition-all duration-300 flex flex-col h-full`}
      >
        {/* Status Header Bar */}
        <div
          className={`-mx-6 -mt-6 mb-4 px-6 py-3 ${config.bgColor} rounded-t-xl border-b ${config.borderColor}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <StatusIcon className="w-5 h-5 text-current text-black dark:text-gray-300" />
              <span className="font-semibold text-sm text-black dark:text-gray-300">
                {config.label}
              </span>
            </div>
            <span className="text-xs text-gray-600 dark:text-gray-400">
              ID: #{invitation.id}
            </span>
          </div>
        </div>

        <div className="flex-1">
          {/* Profile Header */}
          <div className="flex items-start space-x-4 mb-4">
            <div className="relative flex-shrink-0">
              <img
                src={getUserAvatarUrl(talent.user.avatar, talent.user.name)}
                alt={`Avatar ${talent.user.name}`}
                className="w-14 h-14 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  const encodedName = encodeURIComponent(talent.user.name);
                  target.src = `https://ui-avatars.com/api/?name=${encodedName}&length=2&background=6366f1&color=ffffff`;
                }}
              />
              {/* Disability indicator */}
              {talent.disabilitas && talent.disabilitas.length > 0 && (
                <div
                  className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1.5"
                  title="Penyandang disabilitas"
                >
                  <Heart className="w-3 h-3 text-white" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white truncate">
                {talent.user.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 truncate mb-2">
                Posisi: {invitation.position_title}
              </p>
              <div className="flex items-center space-x-3">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(
                    talent.availability
                  )}`}
                >
                  {getAvailabilityLabel(talent.availability)}
                </span>
                <span className="text-xs text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
                  {talent.experience_years} tahun pengalaman
                </span>
              </div>
            </div>
          </div>

          {/* Contact & Location Info */}
          <div className="grid grid-cols-1 gap-2 mb-4 text-sm">
            <div className="flex items-center text-gray-600 dark:text-gray-400">
              <MapPin className="w-4 h-4 mr-3 flex-shrink-0 text-gray-400" />
              <span className="truncate">{talent.user.location}</span>
            </div>
            <div className="flex items-center text-gray-600 dark:text-gray-400">
              <Mail className="w-4 h-4 mr-3 flex-shrink-0 text-gray-400" />
              <span className="truncate">{talent.user.email}</span>
            </div>
            {talent.user.phone && (
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <Phone className="w-4 h-4 mr-3 flex-shrink-0 text-gray-400" />
                <span className="truncate">{talent.user.phone}</span>
              </div>
            )}
            {invitation.salary_offer && (
              <div className="flex items-center text-gray-600 dark:text-gray-400">
                <DollarSign className="w-4 h-4 mr-3 flex-shrink-0 text-gray-400" />
                <span className="truncate">
                  Penawaran: {invitation.salary_offer}
                </span>
              </div>
            )}
          </div>

          {/* Skills */}
          {talent.skills && talent.skills.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Keahlian:
              </h4>
              <div className="flex flex-wrap gap-2">
                {talent.skills
                  .slice(0, 4)
                  .map((skill: string, index: number) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs font-medium rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                {talent.skills.length > 4 && (
                  <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs font-medium rounded-full">
                    +{talent.skills.length - 4} lagi
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Disability Information */}
          {talent.disabilitas && talent.disabilitas.length > 0 && (
            <div className="mb-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="flex items-center mb-2">
                  <Heart className="w-4 h-4 text-blue-600 flex-shrink-0 mr-2" />
                  <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                    Informasi Disabilitas:
                  </span>
                </div>
                <div className="space-y-1">
                  {talent.disabilitas.map((disability: DisabilitasProfile) => (
                    <div
                      key={disability.id}
                      className="text-xs text-blue-700 dark:text-blue-300"
                    >
                      {disability.kategori_disabilitas} -{" "}
                      {disability.tingkat_disabilitas}
                      {disability.deskripsi && (
                        <span className="text-blue-600 dark:text-blue-400">
                          {" "}
                          ({disability.deskripsi})
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Timeline */}
          <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Timeline Undangan:
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <span className="font-medium">Dikirim</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    {formatDateTime(invitation.sent_at)}
                  </p>
                </div>
              </div>

              {invitation.responded_at && (
                <div className="flex items-start space-x-3">
                  <div
                    className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      invitation.status === "diterima"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  ></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">
                        {invitation.status === "diterima"
                          ? "Diterima"
                          : "Ditolak"}
                      </span>
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDateTime(invitation.responded_at)}
                    </p>
                  </div>
                </div>
              )}

              {invitation.interview_scheduled_at && (
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Wawancara Dijadwalkan</span>
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDateTime(invitation.interview_scheduled_at)}
                    </p>
                  </div>
                </div>
              )}

              {invitation.hired_at && (
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Dipekerjakan</span>
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDateTime(invitation.hired_at)}
                    </p>
                  </div>
                </div>
              )}

              {invitation.cancelled_at && (
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-gray-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Dibatalkan</span>
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDateTime(invitation.cancelled_at)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Status-specific notifications */}
          {invitation.status === "wawancara" && (
            <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <div className="flex items-start space-x-2">
                <MessageSquare className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-1">
                    Tahap Wawancara
                  </p>
                  <p className="text-xs text-blue-700 dark:text-blue-400">
                    Kandidat sudah masuk tahap wawancara. Koordinasikan jadwal
                    dan proses selanjutnya.
                  </p>
                </div>
              </div>
            </div>
          )}

          {invitation.status === "hired" && (
            <div className="mb-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 border border-purple-200 dark:border-purple-800 rounded-lg">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                    <UserCheck className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-purple-800 dark:text-purple-300 mb-2">
                    Kandidat Berhasil Dipekerjakan!
                  </p>
                  <p className="text-xs text-purple-700 dark:text-purple-400">
                    {talent.user.name} telah resmi bergabung sebagai{" "}
                    {invitation.position_title}.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Link
            href={`/talent-pool/${talent.id}`}
            className="flex-1 text-center px-4 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
          >
            <Eye className="w-4 h-4 mr-2" />
            Lihat Profile
          </Link>

          {/* Status Update Buttons */}
          {canUpdateToInterview && (
            <button
              onClick={() => updateInvitationStatus(invitation.id, "wawancara")}
              disabled={updatingStatus === invitation.id}
              className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
            >
              {updatingStatus === invitation.id ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Wawancara
                </>
              )}
            </button>
          )}

          {canUpdateToHired && (
            <button
              onClick={() => updateInvitationStatus(invitation.id, "hired")}
              disabled={updatingStatus === invitation.id}
              className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
            >
              {updatingStatus === invitation.id ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <UserCheck className="w-4 h-4 mr-2" />
                  Pekerjakan
                </>
              )}
            </button>
          )}

          {invitation.status === "menunggu" && (
            <button
              onClick={() => updateInvitationStatus(invitation.id, "cancelled")}
              disabled={updatingStatus === invitation.id}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
            >
              {updatingStatus === invitation.id ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <XCircle className="w-4 h-4 mr-2" />
                  Batalkan
                </>
              )}
            </button>
          )}
        </div>
      </div>
    );
  };

  // Loading State
  if (loading) {
    return (
      <div>
        <PageBreadcrumb pageTitle="Tracking Talent Pool" />
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
            <p className="text-gray-600 dark:text-gray-400">
              Memuat data undangan...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div>
        <PageBreadcrumb pageTitle="Tracking Talent Pool" />
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-4 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
            <AlertTriangle className="h-8 w-8 text-red-600 dark:text-red-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Terjadi Kesalahan
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <button
            onClick={fetchInvitations}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center mx-auto"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageBreadcrumb pageTitle="Tracking Talent Pool" />
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm  mb-5 rounded-2xl">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900  dark:text-white">
                Tracking Talent Pool
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-1">
                Kelola dan pantau undangan kerja untuk talenta disabilitas
              </p>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-300">
              <User className="w-4 h-4" />
              <span>Total: {invitations.length} undangan</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm sticky top-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Filter Status
            </h2>

            {/* Search */}
            <div className="relative mb-6">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Cari talent atau posisi..."
                value={searchTerm}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setSearchTerm(e.target.value)
                }
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>

            {/* Status Filters */}
            <div className="space-y-2">
              <button
                onClick={() => setStatusFilter("all")}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  statusFilter === "all"
                    ? "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                <span>Semua Status</span>
                <span className="bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded-full text-xs">
                  {statusCounts.all}
                </span>
              </button>

              {Object.entries(statusConfig).map(([status, config]) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status as StatusFilter)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    statusFilter === status
                      ? config.color
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <div className="flex items-center">
                    <config.icon className="w-4 h-4 mr-2" />
                    <span>{config.label}</span>
                  </div>
                  <span className="bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded-full text-xs">
                    {statusCounts[status as keyof typeof statusCounts]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {filteredInvitations.length > 0 ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {filteredInvitations.map((invitation) => (
                <InvitationCard key={invitation.id} invitation={invitation} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                <Send className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {statusFilter === "all"
                  ? "Belum ada undangan"
                  : `Belum ada undangan dengan status ${statusConfig[
                      statusFilter as keyof typeof statusConfig
                    ]?.label.toLowerCase()}`}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {statusFilter === "all"
                  ? "Mulai kirim undangan ke talent pool untuk melihat tracking di sini"
                  : "Coba ubah filter atau cari dengan kata kunci lain"}
              </p>
              {statusFilter === "all" ? (
                <Link
                  href="/talent-pool"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  Lihat Talent Pool
                </Link>
              ) : (
                <button
                  onClick={() => setStatusFilter("all")}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  Lihat Semua Undangan
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
