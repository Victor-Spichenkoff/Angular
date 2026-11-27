import { HttpInterceptorFn } from "@angular/common/http";

export const loggerInterceptor: HttpInterceptorFn = (req, next) => {

    const isNest = req.url.includes("2006")

    if(!isNest) 
        return next(req);
    
    console.log("Modificado!")

    const reqModificada = req.clone({
        setHeaders: { MeuHeader: `MeuHeader ${"Victor é o melhor"}` },
    });
    return next(reqModificada);
};