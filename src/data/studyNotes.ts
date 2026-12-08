export type { StudyModule, Flashcard, StudyNote } from "./studyTypes";

import { STUDY_NOTES_UMUM } from "./studyNotesUmum";
import { STUDY_NOTES_KHUSUS } from "./studyNotesKhusus";
import type { StudyNote } from "./studyTypes";

export const STUDY_NOTES: StudyNote[] = [
  ...STUDY_NOTES_UMUM,
  ...STUDY_NOTES_KHUSUS,
];
