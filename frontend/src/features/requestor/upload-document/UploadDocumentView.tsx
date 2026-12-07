"use client";

import * as React from "react";
import { RequestorShell } from "../components/RequestorShell";
import type { DocumentTypeKey } from "./constants";
import { UploadDocumentForm } from "./UploadDocumentForm";

export interface UploadDocumentViewProps {
  documentType: DocumentTypeKey;
  lockDocumentType?: boolean;
}

export function UploadDocumentView({
  documentType,
  lockDocumentType = true,
}: UploadDocumentViewProps) {
  return (
    <RequestorShell activeRoute={`${documentType}:upload`}>
      <UploadDocumentForm
        key={documentType}
        documentType={documentType}
        lockDocumentType={lockDocumentType}
      />
    </RequestorShell>
  );
}
