import { Injectable, signal } from '@angular/core';
import { PRODUCT_URL } from '../../constant/urlconstant';
import { Products } from '../../components/nonReactiveComponent/product.model';
import { HttpClient, HttpResponse } from '@angular/common/http';
import {
  catchError,
  firstValueFrom,
  map,
  Observable,
  throwError as observableThrowError,
  retry,
  throwError,
} from 'rxjs';
import { outputAst } from '@angular/compiler';
import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  // private readonly productUrl=`${environment.baseUrl}${PRODUCT_URL}`

  private readonly productPostUrl = `${environment.baseUrl}${environment.path}${environment.productPosturl}`;
  private readonly productGettUrl = `${environment.baseUrl}${environment.path}${environment.productGeturl}`;
  constructor(private readonly http: HttpClient) {
    console.log('from service');
  }

  createProduct(product: Products): Observable<Products> {
    return this.http.post<Products>(this.productPostUrl, product);
  }

  getProduct(): Observable<Products[]> {
    return this.http.get<Products[]>(this.productGettUrl);
  }
}
