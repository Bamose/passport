export type ApprovalResult =
  | 'approved'
  | 'notFound'
  | 'alreadyApproved'
  | 'simulated';

export const approvalErrors = {
  notFound: { status: 404, error: 'Not found' },
  alreadyApproved: { status: 409, error: 'Already approved' },
  simulated: { status: 409, error: 'Simulated versions cannot be approved' },
} as const;
