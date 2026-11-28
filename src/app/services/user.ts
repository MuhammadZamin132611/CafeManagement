import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Service()
export class User {
    url = environment.apiUrl;
    private httpClient = inject(HttpClient);
}
