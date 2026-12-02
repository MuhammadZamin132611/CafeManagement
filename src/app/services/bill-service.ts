import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class BillService {

    url = environment.apiUrl + '/bill';
    private http = inject(HttpClient);

    generateReport(data: any) {
        return this.http.post(this.url + '/generateReport', data, {
            headers: new HttpHeaders().set('Content-Type', 'application/json')
        });
    }

    getPdf(data: any): Observable<Blob> {
        return this.http.post(`${this.url}/getPdf`, data, {
            responseType: 'blob'
        });
    }

    getBills() {
        return this.http.get(this.url + '/getBills');
    }

    deleteBills(id: any) {
        return this.http.post(this.url + '/delete/' + id, {
            headers: new HttpHeaders().set('Content-Type', 'application/json')
        });
    }

}
