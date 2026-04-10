import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Category } from '../data/category';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {

  private categoriesUrl = `http://localhost:8080/v1/categories`;

  constructor(private http: HttpClient) { }

  getAll () : Observable<Category[]> {
    return this.http.get<Category[]>(this.categoriesUrl) ;
  }

}
