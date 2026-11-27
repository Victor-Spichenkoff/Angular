import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { API_URL, STOPBUS_URL } from '../../../core/api.config';

@Service()
export class AuthApiService {
    http = inject(HttpClient)
    baseUrl = `${API_URL}/auth`// isso facilita a separar
    baseStopBusUrl = `${STOPBUS_URL}/auth`

    callTest() {
        return this.http.get(`${API_URL}/teste`,{responseType: 'text'})
    }
}
