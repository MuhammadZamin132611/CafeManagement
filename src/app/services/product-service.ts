import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Service()
export class ProductService {
    url = environment.apiUrl + '/product';
    private http = inject(HttpClient);

    getProducts() {
        return this.http.get(this.url + '/get');
    }

    addProduct(data: any) {
        return this.http.post(this.url + '/add', data, {
            headers: new HttpHeaders().set('Content-Type', 'application/json')
        });
    }

    updateProduct(data: any) {
        return this.http.post(this.url + '/update', data, {
            headers: new HttpHeaders().set('Content-Type', 'application/json')
        });
    }

    deleteProduct(id: any) {
        return this.http.post(this.url + '/delete/' + id, {
            headers: new HttpHeaders().set('Content-Type', 'application/json')
        });
    }

    updateStatus(data: any) {
        return this.http.post(this.url + '/updateStatus', data, {
            headers: new HttpHeaders().set('Content-Type', 'application/json')
        });
    }

    getProductByCategory(id: any) {
        return this.http.get(this.url + '/getByCategory/' + id);
    }

    getById(id: any) {
        return this.http.get(this.url + '/getById/' + id);
    }
}
