export type DocumentActivityStatus =
  | "Pending"
  | "In Approval"
  | "Approved"
  | "Rejected";

export type DocumentActivityType =
  | "Submitted"
  | "In Review"
  | "Approved"
  | "Rejected";

export interface DocumentActivityTimelineStep {
  id: string;
  stage: string;
  actor: string;
  action: string;
  timestamp: string;
  note: string;
  tone: "blue" | "amber" | "green" | "red";
}

export interface AdminDocumentActivityItem {
  id: string;
  documentNumber: string;
  documentTitle: string;
  revision: string;
  requestor: string;
  department: string;
  documentType: string;
  activity: DocumentActivityType;
  status: DocumentActivityStatus;
  dateIso: string; // YYYY-MM-DD for date filter
  dateTimeLabel: string;
  remarks: string;
  handledBy: string;
  timeline: DocumentActivityTimelineStep[];
}

export const DOCUMENT_ACTIVITY_PAGE_SIZE = 5;

export const DOCUMENT_ACTIVITY_TYPE_OPTIONS: string[] = [
  "BRD",
  "SRS",
  "Guideline",
  "SOP",
  "Other Document",
];

export const DOCUMENT_ACTIVITY_STATUS_OPTIONS: DocumentActivityStatus[] = [
  "Pending",
  "In Approval",
  "Approved",
  "Rejected",
];

export const INITIAL_DOCUMENT_ACTIVITIES: AdminDocumentActivityItem[] = [
  {
    id: "act-doc-1",
    documentNumber: "PTSME-IT-APPS-BRD-011",
    documentTitle: "BRD Vendor Portal Integration",
    revision: "Rev1",
    requestor: "Andi Pratama",
    department: "IT",
    documentType: "BRD",
    activity: "Submitted",
    status: "Pending",
    dateIso: "2026-05-12",
    dateTimeLabel: "May 12, 2026, 09:15",
    remarks: "The document has been uploaded",
    handledBy: "Deni Andrean (IT Team Lead)",
    timeline: [
      {
        id: "t-1-1",
        stage: "Submission",
        actor: "Andi Pratama",
        action: "Uploaded document for approval",
        timestamp: "May 12, 2026, 09:15",
        note: "Initial BRD submission for vendor portal synchronization.",
        tone: "blue",
      },
      {
        id: "t-1-2",
        stage: "IT Team Lead Review",
        actor: "Deni Andrean",
        action: "Waiting for approval",
        timestamp: "Pending",
        note: "Queued for IT Team Lead verification.",
        tone: "amber",
      },
    ],
  },
  {
    id: "act-doc-2",
    documentNumber: "PTSME-IT-APPS-SRS-013",
    documentTitle: "SRS Application PCMS",
    revision: "Rev1",
    requestor: "Siti Nurhaliza",
    department: "IT",
    documentType: "SRS",
    activity: "Approved",
    status: "Approved",
    dateIso: "2026-05-13",
    dateTimeLabel: "May 13, 2026, 14:32",
    remarks: "The document has been approved",
    handledBy: "Wahyu (IT Manager)",
    timeline: [
      {
        id: "t-2-1",
        stage: "Submission",
        actor: "Siti Nurhaliza",
        action: "Uploaded document",
        timestamp: "May 11, 2026, 10:05",
        note: "Submitted SRS PCMS revision 1.",
        tone: "blue",
      },
      {
        id: "t-2-2",
        stage: "IT Assistant Manager",
        actor: "Mahmud Amma Rizki",
        action: "Approved stage",
        timestamp: "May 12, 2026, 15:40",
        note: "Technical architecture verified.",
        tone: "green",
      },
      {
        id: "t-2-3",
        stage: "IT Manager",
        actor: "Wahyu",
        action: "Final approval completed",
        timestamp: "May 13, 2026, 14:32",
        note: "Signed digitally and marked as controlled document.",
        tone: "green",
      },
    ],
  },
  {
    id: "act-doc-3",
    documentNumber: "PTSME-IT-APPS-GUIDELINE-002",
    documentTitle: "Guideline Request Overtime",
    revision: "Rev0",
    requestor: "Budi Santoso",
    department: "IT",
    documentType: "Guideline",
    activity: "Rejected",
    status: "Rejected",
    dateIso: "2026-05-14",
    dateTimeLabel: "May 14, 2026, 11:20",
    remarks: "Revised document required before approval",
    handledBy: "Reni Wahdini (IT Team Lead)",
    timeline: [
      {
        id: "t-3-1",
        stage: "Submission",
        actor: "Budi Santoso",
        action: "Uploaded document",
        timestamp: "May 13, 2026, 08:50",
        note: "Submitted overtime request operational guideline.",
        tone: "blue",
      },
      {
        id: "t-3-2",
        stage: "IT Team Lead Review",
        actor: "Reni Wahdini",
        action: "Rejected document",
        timestamp: "May 14, 2026, 11:20",
        note: "Approval threshold table on section 3 needs revision.",
        tone: "red",
      },
    ],
  },
  {
    id: "act-doc-4",
    documentNumber: "PTSME-IT-OTH-005",
    documentTitle: "Form Permintaan Akses Server",
    revision: "Rev0",
    requestor: "Rina Aprilia",
    department: "OPERATIONS",
    documentType: "Other Document",
    activity: "Submitted",
    status: "Pending",
    dateIso: "2026-05-15",
    dateTimeLabel: "May 15, 2026, 16:45",
    remarks: "Pending document review",
    handledBy: "Deni Andrean (IT DevOps)",
    timeline: [
      {
        id: "t-4-1",
        stage: "Submission",
        actor: "Rina Aprilia",
        action: "Uploaded other document",
        timestamp: "May 15, 2026, 16:45",
        note: "Direct sign-off request for staging server access.",
        tone: "blue",
      },
      {
        id: "t-4-2",
        stage: "Approver Queue",
        actor: "Deni Andrean",
        action: "Awaiting sign-off",
        timestamp: "Pending",
        note: "Document is pending reviewer action.",
        tone: "amber",
      },
    ],
  },
  {
    id: "act-doc-5",
    documentNumber: "PTSME-IT-APPS-SOP-014",
    documentTitle: "SOP Incident Escalation",
    revision: "Rev2",
    requestor: "Dika Ramadhan",
    department: "IT",
    documentType: "SOP",
    activity: "Approved",
    status: "Approved",
    dateIso: "2026-05-16",
    dateTimeLabel: "May 16, 2026, 10:12",
    remarks: "The document has been approved",
    handledBy: "Wahyu (IT Manager)",
    timeline: [
      {
        id: "t-5-1",
        stage: "Submission",
        actor: "Dika Ramadhan",
        action: "Uploaded SOP Rev2",
        timestamp: "May 14, 2026, 09:30",
        note: "Updated SLA escalation matrix.",
        tone: "blue",
      },
      {
        id: "t-5-2",
        stage: "IT DevOps",
        actor: "Reni Wahdini",
        action: "Approved stage",
        timestamp: "May 15, 2026, 13:18",
        note: "Escalation contacts confirmed.",
        tone: "green",
      },
      {
        id: "t-5-3",
        stage: "IT Manager",
        actor: "Wahyu",
        action: "Final approval completed",
        timestamp: "May 16, 2026, 10:12",
        note: "Approved and published to active SOP repository.",
        tone: "green",
      },
    ],
  },
  {
    id: "act-doc-6",
    documentNumber: "PTSME-IT-APPS-GUIDELINE-010",
    documentTitle: "Guideline CI/CD Release Checklist",
    revision: "Rev1",
    requestor: "Neli Fauziyah",
    department: "IT",
    documentType: "Guideline",
    activity: "In Review",
    status: "In Approval",
    dateIso: "2026-05-17",
    dateTimeLabel: "May 17, 2026, 13:05",
    remarks: "Forwarded to IT Assistant Manager",
    handledBy: "Mahmud Amma Rizki (IT Assistant Manager)",
    timeline: [
      {
        id: "t-6-1",
        stage: "Submission",
        actor: "Neli Fauziyah",
        action: "Uploaded document",
        timestamp: "May 16, 2026, 11:00",
        note: "Submitted CI/CD release verification checklist.",
        tone: "blue",
      },
      {
        id: "t-6-2",
        stage: "IT DevOps",
        actor: "Deni Andrean",
        action: "Approved stage",
        timestamp: "May 17, 2026, 09:40",
        note: "Rollback verification steps look solid.",
        tone: "green",
      },
      {
        id: "t-6-3",
        stage: "IT Assistant Manager",
        actor: "Mahmud Amma Rizki",
        action: "In approval review",
        timestamp: "May 17, 2026, 13:05",
        note: "Currently reviewing production deployment sign-off criteria.",
        tone: "blue",
      },
    ],
  },
  {
    id: "act-doc-7",
    documentNumber: "PTSME-FIN-APPS-BRD-008",
    documentTitle: "BRD Automated Invoice Matching",
    revision: "Rev0",
    requestor: "Siti Aminah",
    department: "FINANCE",
    documentType: "BRD",
    activity: "In Review",
    status: "In Approval",
    dateIso: "2026-05-18",
    dateTimeLabel: "May 18, 2026, 10:28",
    remarks: "Under review by IT DevOps",
    handledBy: "Reni Wahdini (IT DevOps)",
    timeline: [
      {
        id: "t-7-1",
        stage: "Submission",
        actor: "Siti Aminah",
        action: "Uploaded document",
        timestamp: "May 17, 2026, 14:15",
        note: "Three-way invoice matching business requirement.",
        tone: "blue",
      },
      {
        id: "t-7-2",
        stage: "IT Team Lead",
        actor: "Deni Andrean",
        action: "Approved stage",
        timestamp: "May 18, 2026, 10:28",
        note: "Forwarded to IT DevOps for integration review.",
        tone: "green",
      },
    ],
  },
  {
    id: "act-doc-8",
    documentNumber: "PTSME-HR-APPS-SOP-007",
    documentTitle: "SOP Onboarding System Access",
    revision: "Rev1",
    requestor: "Rafi Pratama",
    department: "HR",
    documentType: "SOP",
    activity: "Approved",
    status: "Approved",
    dateIso: "2026-05-19",
    dateTimeLabel: "May 19, 2026, 15:50",
    remarks: "The document has been approved",
    handledBy: "Wahyu (IT Manager)",
    timeline: [
      {
        id: "t-8-1",
        stage: "Submission",
        actor: "Rafi Pratama",
        action: "Uploaded document",
        timestamp: "May 17, 2026, 09:00",
        note: "Account provisioning steps for new joiners.",
        tone: "blue",
      },
      {
        id: "t-8-2",
        stage: "IT Manager",
        actor: "Wahyu",
        action: "Final approval completed",
        timestamp: "May 19, 2026, 15:50",
        note: "Approved for HR & IT onboarding use.",
        tone: "green",
      },
    ],
  },
  {
    id: "act-doc-9",
    documentNumber: "PTSME-ENG-APPS-SRS-009",
    documentTitle: "SRS Document Watermark Engine",
    revision: "Rev0",
    requestor: "Rafi Pratama",
    department: "ENGINEERING",
    documentType: "SRS",
    activity: "Rejected",
    status: "Rejected",
    dateIso: "2026-05-20",
    dateTimeLabel: "May 20, 2026, 11:10",
    remarks: "Missing PDF encryption benchmark section",
    handledBy: "Mahmud Amma Rizki (IT Assistant Manager)",
    timeline: [
      {
        id: "t-9-1",
        stage: "Submission",
        actor: "Rafi Pratama",
        action: "Uploaded document",
        timestamp: "May 18, 2026, 16:20",
        note: "Controlled PDF watermark engine technical spec.",
        tone: "blue",
      },
      {
        id: "t-9-2",
        stage: "IT Assistant Manager",
        actor: "Mahmud Amma Rizki",
        action: "Rejected document",
        timestamp: "May 20, 2026, 11:10",
        note: "Please include encryption overhead benchmark before resubmitting.",
        tone: "red",
      },
    ],
  },
  {
    id: "act-doc-10",
    documentNumber: "PTSME-IT-OTH-008",
    documentTitle: "Berita Acara Serah Terima Perangkat",
    revision: "Rev0",
    requestor: "Neli Fauziyah",
    department: "IT",
    documentType: "Other Document",
    activity: "Submitted",
    status: "Pending",
    dateIso: "2026-05-21",
    dateTimeLabel: "May 21, 2026, 08:40",
    remarks: "The document has been uploaded",
    handledBy: "Deni Andrean (IT Team Lead)",
    timeline: [
      {
        id: "t-10-1",
        stage: "Submission",
        actor: "Neli Fauziyah",
        action: "Uploaded other document",
        timestamp: "May 21, 2026, 08:40",
        note: "Hardware handover record awaiting digital signature.",
        tone: "blue",
      },
    ],
  },
];
