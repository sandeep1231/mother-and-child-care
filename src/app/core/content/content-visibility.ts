import { Approvable, Approval } from '../models/content.models';

/** Only approved content is ever shown. Draft / pending items stay in the data files, hidden. */
export function isVisible(approval: Approval | undefined | null): boolean {
  return approval?.status === 'approved';
}

/** Whether a field is approved (type guard). */
export function isApproved<T>(field: Approvable<T> | null | undefined): field is Approvable<T> {
  return !!field && field.approval.status === 'approved';
}

/** Returns the field when it is approved, otherwise null. */
export function visibleField<T>(field: Approvable<T> | null | undefined): Approvable<T> | null {
  return isApproved(field) ? field : null;
}
