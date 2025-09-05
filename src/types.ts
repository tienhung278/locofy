export type NodeType = 'Div' | 'Input' | 'Image' | 'Button';

// Using UINode to avoid collision with DOM's Node type
export type UINode = {
  id: string;
  x: number;
  y: number;
  name: string;
  type: NodeType;
  width: number;
  height: number;
  display?: string;
  text?: string; // used for inner text (Div/Button) or placeholder (Input) or alt (Image)
  background?: string;
  color?: string;
  border?: string;
  styles?: Record<string, string>; // arbitrary css properties (new styles can be added)
  children: UINode[];
};

export type ComponentMap = Record<string, string>; // nodeId -> C1/C2/...
