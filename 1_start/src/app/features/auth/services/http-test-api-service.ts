import { inject, Service } from '@angular/core';
import { API_URL } from '../../../core/api.config';
import { HttpClient } from '@angular/common/http';

@Service()
export class HttpTestApiService {
    baseUrl = `${API_URL}/points`;
    http = inject(HttpClient)

    list() {
        return this.http.get<Point[]>(`${this.baseUrl}/leaderboard/points`);
    }
}


export interface Audit {
    entityName: string,
    entityId: string,
    action: string,
    changes: [
        {
            key: string,
            oldValue: string | null,
            newValue: null
        }
    ],
    changedBy: string
}

export interface Point {
      userId: number,
    bestMatchCorrects: number,
    totalPoints: number,
    totalCorrects: number,
    totalUsedHelps: number,
    avgTotalTime: number,
    userName: string
}