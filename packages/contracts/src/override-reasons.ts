import { z } from 'zod';

export const overrideReasons = {
  DOCUMENT_INSPECTED: {
    en: 'Document inspected manually',
    am: 'ሰነዱ በእጅ ተመርምሯል',
  },
  IDENTITY_CONFIRMED: {
    en: 'Identity confirmed with other evidence',
    am: 'ማንነቱ በሌላ ማስረጃ ተረጋግጧል',
  },
  SUPERVISOR_APPROVED: {
    en: 'Supervisor approved',
    am: 'ተቆጣጣሪ አጽድቋል',
  },
  CAPTURE_PROBLEM: {
    en: 'Equipment or capture problem',
    am: 'የመሳሪያ ወይም የምስል ችግር',
  },
  OFFICER_CONCERN: {
    en: 'Officer concern not shown by the check',
    am: 'ምርመራው ያላሳየው የባለሥልጣኑ ስጋት',
  },
} as const;

export type OverrideReasonCode = keyof typeof overrideReasons;

export const overrideReasonCodeSchema = z.enum(
  Object.keys(overrideReasons) as [OverrideReasonCode, ...OverrideReasonCode[]],
);
