export type DocumentStatusType =
  | "submitted"
  | "pending"
  | "in_approval"
  | "completed"
  | "rejected";

export interface SummaryStatItem {
  id: string;
  label: string;
  count: number;
  status: DocumentStatusType;
}

export interface ApprovalSliceItem {
  id: string;
  label: string;
  count: number;
  percentage: number;
  color: string;
}

export interface AttentionDocumentItem {
  id: string;
  title: string;
  statusText: string;
  timeAgo: string;
  status: Extract<DocumentStatusType, "pending" | "completed" | "rejected">;
}

export interface SidebarCategory {
  id: string;
  label: string;
  icon: "sop" | "guideline" | "brd" | "srs" | "other";
  items: {
    id: string;
    label: string;
  }[];
}

export const REQUESTOR_USER_NAME = "Neli Fauziyah";

export const SUMMARY_STATS: SummaryStatItem[] = [
  {
    id: "total-submitted",
    label: "Total Submitted",
    count: 24,
    status: "submitted",
  },
  {
    id: "pending-approval",
    label: "Pending Approval",
    count: 5,
    status: "pending",
  },
  {
    id: "in-approval",
    label: "In Approval",
    count: 8,
    status: "in_approval",
  },
  {
    id: "completed",
    label: "Completed",
    count: 9,
    status: "completed",
  },
  {
    id: "rejected",
    label: "Rejected",
    count: 2,
    status: "rejected",
  },
];

export const APPROVAL_STATUS_LEGEND: ApprovalSliceItem[] = [
  {
    id: "pending-approval",
    label: "Pending Approval",
    count: 5,
    percentage: 21,
    color: "#3B74F6",
  },
  {
    id: "in-approval",
    label: "In Approval",
    count: 8,
    percentage: 33,
    color: "#F7CC46",
  },
  {
    id: "completed",
    label: "Completed",
    count: 9,
    percentage: 38,
    color: "#22C585",
  },
  {
    id: "rejected",
    label: "Rejected",
    count: 2,
    percentage: 8,
    color: "#F16262",
  },
];

export const APPROVAL_DONUT_SEGMENTS: ApprovalSliceItem[] = [
  APPROVAL_STATUS_LEGEND[0],
  APPROVAL_STATUS_LEGEND[3],
  APPROVAL_STATUS_LEGEND[1],
  APPROVAL_STATUS_LEGEND[2],
];

export const DOCUMENTS_NEEDING_ATTENTION: AttentionDocumentItem[] = [
  {
    id: "srs-pcms",
    title: "SRS Application PCMS",
    statusText: "Rejected - Please revise and resubmit",
    timeAgo: "1 days ago",
    status: "rejected",
  },
  {
    id: "brd-iss",
    title: "BRD Application ISS",
    statusText: "Pending Approval",
    timeAgo: "2 days ago",
    status: "pending",
  },
  {
    id: "guideline-overtime",
    title: "Guideline Request Overtime",
    statusText: "Pending Approval",
    timeAgo: "3 days ago",
    status: "pending",
  },
  {
    id: "guideline-mr-sr",
    title: "Guideline MR & SR",
    statusText: "Completed",
    timeAgo: "4 days ago",
    status: "completed",
  },
];

const STANDARD_CATEGORY_ITEMS = [
  { id: "upload", label: "Upload Document" },
  { id: "my-submission", label: "My Submission" },
  { id: "completed", label: "Completed Document" },
  { id: "rejected", label: "Rejected Document" },
];

export const SIDEBAR_CATEGORIES: SidebarCategory[] = [
  {
    id: "sop",
    label: "SOP",
    icon: "sop",
    items: STANDARD_CATEGORY_ITEMS,
  },
  {
    id: "guideline",
    label: "Guideline",
    icon: "guideline",
    items: STANDARD_CATEGORY_ITEMS,
  },
  {
    id: "brd",
    label: "Business Requirement Document (BRD)",
    icon: "brd",
    items: STANDARD_CATEGORY_ITEMS,
  },
  {
    id: "srs",
    label: "Software Requirement Specification (SRS)",
    icon: "srs",
    items: STANDARD_CATEGORY_ITEMS,
  },
  {
    id: "other-documents",
    label: "Other Documents",
    icon: "other",
    items: STANDARD_CATEGORY_ITEMS,
  },
];
