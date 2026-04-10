export interface TrainingLog {
  epoch: number;
  loss: number;
  dice: number;
  iou: number;
}

export interface SegmentationResult {
  originalUrl: string;
  maskUrl: string;
  overlayUrl: string;
  diceScore: number;
  iouScore: number;
}

export type ModelStatus = 'idle' | 'training' | 'segmenting' | 'error';
