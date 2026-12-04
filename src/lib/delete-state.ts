/** What « Supprimer mon compte » answers (src/app/auth-actions.ts deleteAccount). */
export type DeleteState = {
  /** `subscription`: a subscription still renews, it must be cancelled first. */
  status: 'idle' | 'error' | 'subscription';
  message: string;
};

export const DELETE_IDLE: DeleteState = { status: 'idle', message: '' };

/** Set for a few minutes once the account is deleted: /compte-supprime then clears the device. */
export const DELETED_COOKIE = 'mounas_deleted';
