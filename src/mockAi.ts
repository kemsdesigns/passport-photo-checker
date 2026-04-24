export type CheckStatus = 'pass' | 'fail' | 'warning';

export interface CheckItem {
  status: CheckStatus;
  note: string;
}

export interface AnalysisResult {
  verdict: 'Pass' | 'Fail' | 'Needs Adjustment' | 'Uncertain';
  checklist: {
    background: CheckItem;
    lighting: CheckItem;
    face_position: CheckItem;
    expression: CheckItem;
    eyes: CheckItem;
    glasses: CheckItem;
    headwear: CheckItem;
    obstruction: CheckItem;
    quality: CheckItem;
    framing: CheckItem;
  };
  issues: string[];
  fixes: string[];
}

export const analyzeImageMock = async (_file: File): Promise<AnalysisResult> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 2500));

  // Randomize the result to make it interesting
  const random = Math.random();

  if (random > 0.7) {
    // Perfect pass
    return {
      verdict: 'Pass',
      checklist: {
        background: { status: 'pass', note: 'Plain white background detected.' },
        lighting: { status: 'pass', note: 'Even lighting across face.' },
        face_position: { status: 'pass', note: 'Face is centered and looking forward.' },
        expression: { status: 'pass', note: 'Neutral expression detected.' },
        eyes: { status: 'pass', note: 'Eyes open and clearly visible.' },
        glasses: { status: 'pass', note: 'No glasses detected.' },
        headwear: { status: 'pass', note: 'No headwear detected.' },
        obstruction: { status: 'pass', note: 'No obstructions.' },
        quality: { status: 'pass', note: 'Sharp and clear image.' },
        framing: { status: 'pass', note: 'Proper framing.' },
      },
      issues: [],
      fixes: [],
    };
  } else if (random > 0.3) {
    // Needs adjustment
    return {
      verdict: 'Needs Adjustment',
      checklist: {
        background: { status: 'pass', note: 'Plain white background detected.' },
        lighting: { status: 'warning', note: 'Slight shadow on the left side of the face.' },
        face_position: { status: 'pass', note: 'Face is centered.' },
        expression: { status: 'pass', note: 'Neutral expression detected.' },
        eyes: { status: 'pass', note: 'Eyes open.' },
        glasses: { status: 'pass', note: 'No glasses.' },
        headwear: { status: 'pass', note: 'No headwear.' },
        obstruction: { status: 'pass', note: 'No obstructions.' },
        quality: { status: 'pass', note: 'Good resolution.' },
        framing: { status: 'warning', note: 'Slightly too zoomed out.' },
      },
      issues: [
        'Slight shadow visible on the left side of the face.',
        'Subject is framed slightly too far from the camera.'
      ],
      fixes: [
        'Ensure lighting is directly in front of you to eliminate shadows.',
        'Move the camera slightly closer so head and shoulders fill more of the frame.'
      ],
    };
  } else {
    // Fail
    return {
      verdict: 'Fail',
      checklist: {
        background: { status: 'fail', note: 'Background is not plain white (pattern detected).' },
        lighting: { status: 'pass', note: 'Lighting is even.' },
        face_position: { status: 'fail', note: 'Head is tilted slightly to the right.' },
        expression: { status: 'warning', note: 'Slight smile detected.' },
        eyes: { status: 'pass', note: 'Eyes are visible.' },
        glasses: { status: 'pass', note: 'No glasses.' },
        headwear: { status: 'pass', note: 'No headwear.' },
        obstruction: { status: 'pass', note: 'No obstructions.' },
        quality: { status: 'pass', note: 'Good resolution.' },
        framing: { status: 'pass', note: 'Proper framing.' },
      },
      issues: [
        'Background has a visible pattern and is not plain white.',
        'Head is tilted; must be facing directly forward.',
        'Expression is not completely neutral (smiling).'
      ],
      fixes: [
        'Stand against a completely plain white wall or sheet.',
        'Keep your head perfectly straight, looking directly at the lens.',
        'Maintain a neutral expression with your mouth closed.'
      ],
    };
  }
};
