import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Service()
export class CategoryService {
    url = environment.apiUrl + '/category';
    private http = inject(HttpClient);

    addCategory(data: any) {
        return this.http.post(this.url + '/add', data, {
            headers: new HttpHeaders().set('Content-Type', 'application/json')
        });
    }

    updateCategory(data: any) {
        return this.http.post(this.url + '/update', data, {
            headers: new HttpHeaders().set('Content-Type', 'application/json')
        });
    }

    getCategory() {
        return this.http.get(this.url + '/get');
    }

    getFilteredCategorys() {
        return this.http.get(this.url + '/get?filterValue=true');
    }
}
