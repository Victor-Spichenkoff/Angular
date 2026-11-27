import { Component } from '@angular/core';

@Component({
    imports: [],
    selector: 'app-loading',
    styles: ``,
    template: `
        <div class="flex flex-col items-center justify-center gap-3">
        <div
            class="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-indigo-600"
            role="status"
            aria-label="Carregando"
        ></div>

        <span class="text-sm font-medium text-gray-500">
            Loading...
        </span>
        </div>
    `,
})
export class Loading {}
