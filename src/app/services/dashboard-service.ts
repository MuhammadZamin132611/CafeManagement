import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Service()
export class DashboardService {
    url = environment.apiUrl;
    private httpClient = inject(HttpClient);

    getDetails(){
        return this.httpClient.get(this.url+'/dashboard/details')
    }
}
