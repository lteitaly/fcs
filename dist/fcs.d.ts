// LTE ITALY Frequency Color System - generated from colors.json, do not edit
export interface BandColor {
    technology?: 'LTE' | 'NR';
    frequency?: string;
    name: string;
    text: string;
    markerBackground: string;
    markerForeground: string;
}
export type Band = 'B1' | 'B2' | 'B3' | 'B4' | 'B5' | 'B7' | 'B8' | 'B12' | 'B13' | 'B14' | 'B17' | 'B18' | 'B19' | 'B20' | 'B25' | 'B26' | 'B28' | 'B29' | 'B30' | 'B32' | 'B34' | 'B38' | 'B39' | 'B40' | 'B41' | 'B42' | 'B46' | 'B48' | 'B66' | 'B71' | 'N1' | 'N2' | 'N3' | 'N5' | 'N7' | 'N8' | 'N12' | 'N13' | 'N14' | 'N18' | 'N20' | 'N25' | 'N26' | 'N28' | 'N29' | 'N30' | 'N32' | 'N38' | 'N40' | 'N41' | 'N48' | 'N66' | 'N70' | 'N71' | 'N75' | 'N77' | 'N78' | 'N79' | 'N91' | 'N92' | 'N93' | 'N94' | 'N257' | 'N258' | 'N260' | 'N261';
export declare const bands: Record<Band, BandColor>;
export declare const fallback: BandColor;
