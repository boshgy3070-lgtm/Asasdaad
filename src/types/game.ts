export type ClassSection = '2م / أ' | '2م / ب' | '2م / ج';

export const CLASS_SECTIONS: ClassSection[] = ['2م / أ', '2م / ب', '2م / ج'];

export type StageId =
  | 'stage-1'
  | 'stage-2'
  | 'stage-3'
  | 'stage-4'
  | 'stage-5'
  | 'stage-6'
  | 'stage-7'
  | 'stage-8';

export type StageKind = 'true-false' | 'mcq' | 'python-blanks' | 'flowchart' | 'python-loop';

export interface TrueFalseItem {
  id: string;
  number: number;
  statement: string;
  correct: boolean;
  explanation: string;
}

export interface McqItem {
  id: string;
  number: number;
  question: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
  explanation: string;
}

export interface PythonBlankItem {
  id: string;
  rowLabel: string;
  codeTemplate: string; // uses ___ placeholder marker for visual display
  options: string[];
  correctValue: string;
  hint: string;
  explanation: string;
}

export interface FlowchartCase {
  id: string;
  label: string;
  inputSummary: string;
  inputFields: { key: string; label: string; expected: string; placeholder: string }[];
  explanation: string;
  traceSteps: string[];
}

export interface LoopRowExpectation {
  iteration: number;
  iValue: number;
  expectedA: string;
  expectedX: string;
  expectedY: string;
  expectedCond: 'True' | 'False';
  expectedOutput: string;
}

export interface StageDefinition {
  id: StageId;
  stageNumber: number;
  textbookPage: string;
  questionTitle: string;
  shortTitle: string;
  description: string;
  kind: StageKind;
  totalItems: number;
  pointsPerItem: number;
  completionBonus: number;
  trueFalseItems?: TrueFalseItem[];
  mcqItems?: McqItem[];
  pythonBlanks?: PythonBlankItem[];
  flowchartVariant?: 'stage-6' | 'stage-8';
  flowchartCases?: FlowchartCase[];
  loopRows?: LoopRowExpectation[];
}

export interface StageSummary {
  score: number;
  correct: number;
  total: number;
  completedAtMs: number;
}

export interface GameGroupRecord {
  id: string;
  groupName: string;
  className: ClassSection;
  totalScore: number;
  totalCorrect: number;
  totalAnswered: number;
  completedStages: StageId[];
  stageSummaries: Record<string, StageSummary>;
  currentStage: number;
  ownerUid: string;
  lastActivityAtMs: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StageAnswerRecord {
  groupId: string;
  stageId: StageId;
  stageNumber: number;
  className: ClassSection;
  score: number;
  correctCount: number;
  totalCount: number;
  answersMap: Record<string, string>;
  correctMap: Record<string, boolean>;
  updatedAt?: unknown;
}

export type AppRoute = 'home' | 'map' | 'stage' | 'leaderboard' | 'teacher';

export interface ActiveGroupSession {
  id: string;
  groupName: string;
  className: ClassSection;
}

export interface ActiveTeacherSession {
  teacherName: string;
  className: ClassSection | 'all';
}
