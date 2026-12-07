"use client";

import * as React from "react";
import { RequestorShell } from "../components/RequestorShell";
import type { DocumentTypeKey } from "../upload-document/constants";
import { UpdateDocumentForm } from "./UpdateDocumentForm";

export interface UpdateDocumentViewProps {
  documentType: DocumentTypeKey;
}

export function UpdateDocumentView({ documentType }: UpdateDocumentViewProps) {
  return (
    <RequestorShell activeRoute={`${documentType}:my-submission`}>
      <React.Suspense
        fallback={
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
            Loading document...
          </div>
        }
      >
        <UpdateDocumentForm documentType={documentType} />
      </React.Suspense>
    </RequestorShell>
  );
}
