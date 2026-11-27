import { computed, inject, Service, signal } from '@angular/core';
import { Audit, HttpTestApiService, Point } from './http-test-api-service';

@Service()
export class HttpTestService {
    http = inject(HttpTestApiService)

    
    private readonly _points = signal<Point[]>([]);
    private readonly _loading = signal(false);
    private readonly _error = signal<string | null>(null);// se string, mostrar erro

    // esses que são expostos, só leitura
    readonly points = this._points.asReadonly();
    readonly loading = this._loading.asReadonly();
    readonly error = this._error.asReadonly();
    readonly user1 = computed(
        () => this._points().filter(a => a.userId === 1)
    )

    // serve apenas para pegar os dados
    load() {
        this._loading.set(true);
        this._error.set(null);

        // URL que chama algo que retorna [{POINT1}, {POINT2}, ...]
        this.http.list().subscribe({
            next: points => {
                this._points.set(points);
                this._loading.set(false);
            },
            error: () => {
                this._error.set('Não foi possível carregar as tarefas.');
                this._loading.set(false);
            },
        });
    }

}
