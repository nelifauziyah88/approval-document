export type ApproverStatusType =
  | "assigned"
  | "needs_approval"
  | "approved"
  | "revision_requested"
  | "rejected";

export interface ApproverSummaryStatItem {
  id: string;
  label: string;
  caption: string;
  count: number;
  status: ApproverStatusType;
}

export interface ApproverSliceItem {
  id: string;
  label: string;
  count: number;
  percentage: number;
  color: string;
}

export interface ApproverReviewItem {
  id: string;
  title: string;
  category: "SOP" | "BRD" | "SRS" | "Guideline";
  requestor: string;
  statusLabel: string;
  statusNote: string;
  timeAgo: string;
  status: Extract<
    ApproverStatusType,
    "needs_approval" | "revision_requested" | "approved"
  >;
}

export interface ApproverSidebarCategory {
  id: string;
  label: string;
  icon: "sop" | "guideline" | "brd" | "srs" | "other";
  items: {
    id: string;
    label: string;
  }[];
}

export const APPROVER_USER_NAME = "Deni Andrean";

export const APPROVER_SUMMARY_STATS: ApproverSummaryStatItem[] = [
  {
    id: "total-assigned",
    label: "Total Assigned",
    caption: "All incoming documents",
    count: 32,
    status: "assigned",
  },
  {
    id: "needs-approval",
    label: "Needs My Approval",
    caption: "Awaiting your review",
    count: 7,
    status: "needs_approval",
  },
  {
    id: "approved-by-me",
    label: "Approved by Me",
    caption: "Verified and approved",
    count: 21,
    status: "approved",
  },
  {
    id: "revision-requested",
    label: "Revision Requested",
    caption: "Returned for revision",
    count: 3,
    status: "revision_requested",
  },
  {
    id: "rejected",
    label: "Rejected",
    caption: "Declined documents",
    count: 1,
    status: "rejected",
  },
];

export const APPROVER_STATUS_LEGEND: ApproverSliceItem[] = [
  {
    id: "needs-approval",
    label: "Needs Approval",
    count: 7,
    percentage: 22,
    color: "#003EFF",
  },
  {
    id: "approved",
    label: "Approved",
    count: 21,
    percentage: 66,
    color: "#22C585",
  },
  {
    id: "revision-requested",
    label: "Revision Requested",
    count: 3,
    percentage: 9,
    color: "#F7CC46",
  },
  {
    id: "rejected",
    label: "Rejected",
    count: 1,
    percentage: 3,
    color: "#F16262",
  },
];

export const APPROVER_DONUT_SEGMENTS: ApproverSliceItem[] = [
  APPROVER_STATUS_LEGEND[0],
  APPROVER_STATUS_LEGEND[3],
  APPROVER_STATUS_LEGEND[2],
  APPROVER_STATUS_LEGEND[1],
];

export const DOCUMENTS_AWAITING_REVIEW: ApproverReviewItem[] = [
  {
    id: "rev-sop-incident",
    title: "SOP Incident Escalation",
    category: "SOP",
    requestor: "Neli Fauziyah",
    statusLabel: "Needs Approval",
    statusNote: "Waiting for IT Team Lead review",
    timeAgo: "2 hours ago",
    status: "needs_approval",
  },
  {
    id: "rev-brd-vendor",
    title: "BRD Vendor Portal Integration",
    category: "BRD",
    requestor: "Rafi Pratama",
    statusLabel: "Needs Approval",
    statusNote: "Waiting for IT Team Lead review",
    timeAgo: "5 hours ago",
    status: "needs_approval",
  },
  {
    id: "rev-srs-pcms",
    title: "SRS Application PCMS",
    category: "SRS",
    requestor: "Neli Fauziyah",
    statusLabel: "Revision Requested",
    statusNote: "Returned for security matrix update",
    timeAgo: "1 day ago",
    status: "revision_requested",
  },
  {
    id: "rev-gdl-iss",
    title: "Guideline ISS Workflow",
    category: "Guideline",
    requestor: "Siti Aminah",
    statusLabel: "Approved",
    statusNote: "Approved by IT Team Lead",
    timeAgo: "2 days ago",
    status: "approved",
  },
];

const APPROVER_PENDING_ROLE_ITEMS = [
  { id: "pending-it-team-lead", label: "Pending IT Team Lead" },
  { id: "pending-it-devops", label: "Pending IT DevOps" },
  { id: "pending-it-assistant-manager", label: "Pending IT Assistant Manager" },
  { id: "pending-it-manager", label: "Pending IT Manager" },
];

const OTHER_APPROVER_ITEMS = [
  { id: "pending", label: "Pending Document" },
  { id: "completed", label: "Completed Document" },
  { id: "rejected", label: "Rejected Document" },
];

export const APPROVER_SIDEBAR_CATEGORIES: ApproverSidebarCategory[] = [
  {
    id: "sop",
    label: "SOP",
    icon: "sop",
    items: APPROVER_PENDING_ROLE_ITEMS,
  },
  {
    id: "guideline",
    label: "Guideline",
    icon: "guideline",
    items: APPROVER_PENDING_ROLE_ITEMS,
  },
  {
    id: "brd",
    label: "Business Requirement Document (BRD)",
    icon: "brd",
    items: APPROVER_PENDING_ROLE_ITEMS,
  },
  {
    id: "srs",
    label: "Software Requirement Specification (SRS)",
    icon: "srs",
    items: APPROVER_PENDING_ROLE_ITEMS,
  },
  {
    id: "other-documents",
    label: "Other Documents",
    icon: "other",
    items: OTHER_APPROVER_ITEMS,
  },
];
