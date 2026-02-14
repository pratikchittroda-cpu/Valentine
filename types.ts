export interface Photo {
  id: number;
  urls: string[];
  caption: string;
  rotation: number;
}

export interface LoveNote {
  text: string;
  generated: boolean;
}