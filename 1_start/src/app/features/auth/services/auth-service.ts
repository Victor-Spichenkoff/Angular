import { inject, Service } from '@angular/core';
import { AuthApiService } from './auth-api-service';
import { Toast } from '../../../shared/components/toast/toast';

@Service()
export class AuthService {
    api = inject(AuthApiService)
    toast = inject(Toast)


    getTest() {
        this.api.callTest().subscribe({
            next: (res) => {
                this.toast.success("A resposta foi " + res)
            },
            error: (err) => {
                this.toast.error("Erro: " + err.message)
            }
        })

        // rápido, só em caso de sucesso
        this.api.callTest().subscribe((res) => {
            this.toast.success("Resposta solta: " + res)
        })
    }
}
