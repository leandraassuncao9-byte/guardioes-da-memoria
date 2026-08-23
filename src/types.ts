export type RoomId = 
  | 'home'
  | 'sala-fotografias'
  | 'sala-documentos'
  | 'sala-vozes'
  | 'sala-objetos'
  | 'desafio-final'
  | 'relatorio-final';

export type SupportLevel = 'basico' | 'intermediario' | 'avancado';

export type FontSizeOption = 'sm' | 'base' | 'lg' | 'xl' | '2xl';

export interface AccessibilitySettings {
  fontSize: FontSizeOption;
  highContrast: boolean;
  reducedMotion: boolean;
  simplifiedInterface: boolean;
  speechEnabled: boolean;
  speechRate: number;
  soundEffects: boolean;
}

export type ItemType = 'foto' | 'documento' | 'audio' | 'video' | 'objeto' | 'digital';

export interface ItemMetadata {
  catalogCode: string;
  title: string;
  sourceType: string;
  estimatedDate: string;
  location: string;
  originalCollectorOrCreator: string;
  materialMedium: string;
  communityContext: string;
  audioDescription: string;
  transcription?: string;
  preservationWarning: string;
}

export interface ChallengeOption {
  id: string;
  label: string;
  actionText: string;
  isCorrect: boolean;
  feedback: string;
  pedagogicalConcept: string;
}

export interface Challenge {
  id: string;
  roomId: RoomId;
  roomTitle: string;
  title: string;
  itemType: ItemType;
  metadata: ItemMetadata;
  scenario: string;
  scenarioDetailed: string;
  pedagogicalQuestion: string;
  hint: string;
  hintExample?: string;
  options: ChallengeOption[];
  learningSummary: string;
  badgeEarned: string;
  badgeDescription: string;
}

export interface RoomDefinition {
  id: RoomId;
  title: string;
  subtitle: string;
  iconName: string;
  themeDescription: string;
  roomGoal: string;
  learningGoal: string;
  challenges: Challenge[];
  roomBadge: {
    id: string;
    title: string;
    description: string;
  };
}

export interface PreservationPlanDomain {
  id: string;
  domainName: string;
  icon: string;
  dilemma: string;
  options: {
    id: string;
    title: string;
    description: string;
    isOptimal: boolean;
    feedback: string;
    pedagogicalLesson: string;
  }[];
}

export interface ChallengeAttempt {
  challengeId: string;
  attemptsCount: number;
  hintsUsed: boolean;
  selectedOptionId: string;
  isCorrect: boolean;
  completedAt: number;
}

export interface GameProgress {
  currentRoomId: RoomId;
  supportLevel: SupportLevel;
  completedChallenges: Record<string, ChallengeAttempt>;
  preservationPlanChoices: Record<string, string>;
  isFinalCompleted: boolean;
  unlockedBadges: string[];
  totalHintsUsed: number;
  startedAt: number;
  lastPlayedAt: number;
}
