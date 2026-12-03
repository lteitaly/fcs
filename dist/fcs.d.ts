// LTE ITALY Frequency Color System - generated from colors.json, do not edit
export interface BandColor {
    technology?: 'LTE' | 'NR';
    frequency?: string;
    name: string;
    text: string;
    markerBackground: string;
    markerForeground: string;
}
export type Band = 'B1' | 'B3' | 'B7' | 'B8' | 'B20' | 'B28' | 'B32' | 'B38' | 'B40' | 'N1' | 'N3' | 'N7' | 'N8' | 'N20' | 'N28' | 'N32' | 'N38' | 'N78' | 'N257' | 'N258';
export declare const bands: Record<Band, BandColor>;
export declare const fallback: BandColor;
