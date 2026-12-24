export type AdminStatusType = "total" | "pending" | "approved" | "rejected";

export type AdminDocumentStatusLabel = "Pending" | "Approved" | "Rejected";

export type AdminTrendRangeKey = "7d" | "14d" | "30d";

export type AdminActivityTone =
  | "approved"
  | "pending"
  | "rejected"
  | "user"
  | "process";

export interface AdminSidebarNavItem {
  id: string;
  label: string;
  icon: "document-type" | "approval-flow" | "document-activity";
  href?: string;
}

export interface AdminSummaryStatItem {
  id: string;
  label: string;
  caption: string;
  count: number;
  status: AdminStatusType;
}

export interface AdminTrendPoint {
  label: string;
  approved: number;
  pending: number;
  rejected: number;
}

export interface AdminTrendRangeConfig {
  key: AdminTrendRangeKey;
  label: string;
  subtitle: string;
  points: AdminTrendPoint[];
}

export interface AdminStatusSliceItem {
  id: string;
  label: string;
  count: number;
  percentage: number;
  color: string;
}

export interface AdminNewestDocumentItem {
  id: string;
  no: number;
  documentNumber: string;
  documentTitle: string;
  documentType: string;
  status: AdminDocumentStatusLabel;
  uploadDate: string;
  requestor: string;
  department: string;
  currentApprover: string;
}

export interface AdminActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  tone: AdminActivityTone;
}

export const ADMIN_USER_NAME = "Admin";

export const ADMIN_LAST_UPDATED_DATE = "Selasa, 14 Oktober 2026";
export const ADMIN_LAST_UPDATED_TIME = "10:24 WIB";

export const ADMIN_SIDEBAR_NAV_ITEMS: AdminSidebarNavItem[] = [
  {
    id: "document-type",
    label: "Document Type",
    icon: "document-type",
    href: "/admin/document-type",
  },
  {
    id: "approval-flow",
    label: "Approval Flow",
    icon: "approval-flow",
    href: "/admin/approval-flow",
  },
  {
    id: "document-activity",
    label: "Document Activity",
    icon: "document-activity",
    href: "/admin/document-activity",
  },
];

export const ADMIN_SUMMARY_STATS: AdminSummaryStatItem[] = [
  {
    id: "total-document",
    label: "Total Document",
    caption: "All system documents",
    count: 248,
    status: "total",
  },
  {
    id: "pending-approval",
    label: "Pending Approval",
    caption: "Awaiting reviewer action",
    count: 36,
    status: "pending",
  },
  {
    id: "approved",
    label: "Approved",
    caption: "Completed approvals",
    count: 187,
    status: "approved",
  },
  {
    id: "rejected",
    label: "Rejected",
    caption: "Declined documents",
    count: 25,
    status: "rejected",
  },
];

export const ADMIN_TREND_RANGES: Record<
  AdminTrendRangeKey,
  AdminTrendRangeConfig
> = {
  "7d": {
    key: "7d",
    label: "7 Days ago",
    subtitle: "7 days ago",
    points: [
      { label: "8 Okt", approved: 25, pending: 14, rejected: 8 },
      { label: "9 Okt", approved: 27, pending: 18, rejected: 11 },
      { label: "10 Okt", approved: 29, pending: 16, rejected: 9 },
      { label: "11 Okt", approved: 40, pending: 25, rejected: 13 },
      { label: "12 Okt", approved: 32, pending: 19, rejected: 10 },
      { label: "13 Okt", approved: 29, pending: 19, rejected: 9 },
      { label: "14 Okt", approved: 35, pending: 17, rejected: 11 },
    ],
  },
  "14d": {
    key: "14d",
    label: "14 Days ago",
    subtitle: "14 days ago",
    points: [
      { label: "1 Okt", approved: 21, pending: 12, rejected: 6 },
      { label: "3 Okt", approved: 24, pending: 15, rejected: 8 },
      { label: "5 Okt", approved: 28, pending: 17, rejected: 7 },
      { label: "7 Okt", approved: 26, pending: 14, rejected: 9 },
      { label: "9 Okt", approved: 31, pending: 19, rejected: 11 },
      { label: "11 Okt", approved: 40, pending: 25, rejected: 13 },
      { label: "14 Okt", approved: 35, pending: 17, rejected: 11 },
    ],
  },
  "30d": {
    key: "30d",
    label: "30 Days ago",
    subtitle: "30 days ago",
    points: [
      { label: "15 Sep", approved: 18, pending: 10, rejected: 5 },
      { label: "20 Sep", approved: 23, pending: 13, rejected: 7 },
      { label: "25 Sep", approved: 27, pending: 16, rejected: 8 },
      { label: "30 Sep", approved: 30, pending: 18, rejected: 9 },
      { label: "5 Okt", approved: 34, pending: 20, rejected: 10 },
      { label: "10 Okt", approved: 38, pending: 22, rejected: 12 },
      { label: "14 Okt", approved: 35, pending: 17, rejected: 11 },
    ],
  },
};

export const ADMIN_DOCUMENT_STATUS_LEGEND: AdminStatusSliceItem[] = [
  {
    id: "approved",
    label: "Approved",
    count: 187,
    percentage: 75.4,
    color: "#22C585",
  },
  {
    id: "pending-approval",
    label: "Pending Approval",
    count: 36,
    percentage: 14.5,
    color: "#F7CC46",
  },
  {
    id: "rejected",
    label: "Rejected",
    count: 25,
    percentage: 10.1,
    color: "#F16262",
  },
];

export const ADMIN_DOCUMENT_STATUS_SEGMENTS: AdminStatusSliceItem[] = [
  ADMIN_DOCUMENT_STATUS_LEGEND[2],
  ADMIN_DOCUMENT_STATUS_LEGEND[1],
  ADMIN_DOCUMENT_STATUS_LEGEND[0],
];

export const ADMIN_NEWEST_DOCUMENTS: AdminNewestDocumentItem[] = [
  {
    id: "adm-doc-1",
    no: 1,
    documentNumber: "PTSME-IT-APPS-001",
    documentTitle: "Guideline Petty Cash Feature",
    documentType: "Guideline",
    status: "Pending",
    uploadDate: "Okt, 14 2026 09:12",
    requestor: "Neli Fauziyah",
    department: "IT",
    currentApprover: "Reni Wahdini",
  },
  {
    id: "adm-doc-2",
    no: 2,
    documentNumber: "PTSME-IT-TRN-004",
    documentTitle: "Form Permintaan IT",
    documentType: "Form",
    status: "Approved",
    uploadDate: "Okt, 13 2026 16:37",
    requestor: "Rafi Pratama",
    department: "IT",
    currentApprover: "Wahyu",
  },
  {
    id: "adm-doc-3",
    no: 3,
    documentNumber: "PTSME-IT-RPT-003",
    documentTitle: "Laporan Kegiatan",
    documentType: "Report",
    status: "Rejected",
    uploadDate: "Okt, 12 2026 14:20",
    requestor: "Siti Aminah",
    department: "OPERATIONS",
    currentApprover: "Mahmud Amma Rizki",
  },
  {
    id: "adm-doc-4",
    no: 4,
    documentNumber: "PTSME-IT-LTR-004",
    documentTitle: "Surat Permohonan",
    documentType: "Letter",
    status: "Pending",
    uploadDate: "Okt, 10 2026 11:45",
    requestor: "Budi Santoso",
    department: "HR",
    currentApprover: "Deni Andrean",
  },
  {
    id: "adm-doc-5",
    no: 5,
    documentNumber: "PTSME-IT-OTH-005",
    documentTitle: "Dokumen Lainnya",
    documentType: "Other Document",
    status: "Approved",
    uploadDate: "Okt, 09 2026 13:10",
    requestor: "Neli Fauziyah",
    department: "FINANCE",
    currentApprover: "Wahyu",
  },
];

export const ADMIN_NEWEST_ACTIVITIES: AdminActivityItem[] = [
  {
    id: "act-1",
    title: "The document was approved by the IT Manager",
    description: "PTSME-IT-APPS-001 · Guideline Petty Cash Feature",
    time: "10:15",
    tone: "approved",
  },
  {
    id: "act-2",
    title: "Document pending approval",
    description: "PTSME-IT-TRN-004 · Form Permintaan IT",
    time: "09:48",
    tone: "pending",
  },
  {
    id: "act-3",
    title: "The document was rejected by the department head",
    description: "PTSME-IT-RPT-003 · Laporan Kegiatan",
    time: "08:26",
    tone: "rejected",
  },
  {
    id: "act-4",
    title: "A new user has been added",
    description: "Budi Santoso (IT Staff)",
    time: "07:55",
    tone: "user",
  },
  {
    id: "act-5",
    title: "The approval process has been updated",
    description: "Jenis dokumen: Form",
    time: "06:12",
    tone: "process",
  },
];
