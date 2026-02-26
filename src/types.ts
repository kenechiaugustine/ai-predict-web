export interface PredictionData {
    home: string;
    away: string;
    league: string;
    prediction: string;
    odd: number;
    confidence: "low" | "medium" | "high" | string;
    date: string;
    time: string;
    reason: string;
}