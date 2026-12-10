"use client";

import * as React from "react";
import { INITIAL_SUBMISSIONS, type SubmissionItem } from "./mySubmissionData";

const STORAGE_KEY = "approval-document:submissions:v1";
const STORE_EVENT = "approval-document:submissions-updated";

let cachedRaw: string | null = null;
let cachedList: SubmissionItem[] = INITIAL_SUBMISSIONS;

function readSnapshot(): SubmissionItem[] {
  if (typeof window === "undefined") {
    return INITIAL_SUBMISSIONS;
  }

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return INITIAL_SUBMISSIONS;
    }

    if (raw === cachedRaw) {
      return cachedList;
    }

    const parsed = JSON.parse(raw) as SubmissionItem[];
    if (Array.isArray(parsed)) {
      cachedRaw = raw;
      cachedList = parsed;
      return cachedList;
    }
  } catch {
    return INITIAL_SUBMISSIONS;
  }

  return INITIAL_SUBMISSIONS;
}

function getServerSnapshot(): SubmissionItem[] {
  return INITIAL_SUBMISSIONS;
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleChange = () => callback();
  window.addEventListener(STORE_EVENT, handleChange);
  window.addEventListener("storage", handleChange);

  return () => {
    window.removeEventListener(STORE_EVENT, handleChange);
    window.removeEventListener("storage", handleChange);
  };
}

export function useSubmissionsStore(): SubmissionItem[] {
  return React.useSyncExternalStore(
    subscribe,
    readSnapshot,
    getServerSnapshot
  );
}

function writeSnapshot(nextList: SubmissionItem[]): void {
  const serialized = JSON.stringify(nextList);

  cachedRaw = serialized;
  cachedList = nextList;
  window.sessionStorage.setItem(STORAGE_KEY, serialized);
  window.dispatchEvent(new Event(STORE_EVENT));
}

export function updateStoredSubmission(updatedItem: SubmissionItem): void {
  if (typeof window === "undefined") {
    return;
  }

  const currentList = readSnapshot();
  const nextList = currentList.map((item) =>
    item.id === updatedItem.id ? updatedItem : item
  );
  writeSnapshot(nextList);
}

export function upsertStoredSubmission(item: SubmissionItem): void {
  if (typeof window === "undefined") {
    return;
  }

  const currentList = readSnapshot();
  const exists = currentList.some((existing) => existing.id === item.id);
  const nextList = exists
    ? currentList.map((existing) =>
        existing.id === item.id ? item : existing
      )
    : [item, ...currentList];
  writeSnapshot(nextList);
}

export function removeStoredSubmission(id: string): void {
  if (typeof window === "undefined") {
    return;
  }

  const currentList = readSnapshot();
  const nextList = currentList.filter((item) => item.id !== id);
  writeSnapshot(nextList);
}
