import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost/snpa-backend'; // Chemin correct

  constructor(private http: HttpClient) {}

  login(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login.php`, data);
  }
  getArticles(): Observable<any> {
  return this.http.get(`${this.baseUrl}/get_articles.php`);
}

addArticle(data: any): Observable<any> {
  return this.http.post(`${this.baseUrl}/add_article.php`, data);
}

updateArticle(data: any): Observable<any> {
  return this.http.post(`${this.baseUrl}/update_article.php`, data);
}

deleteArticle(id: number): Observable<any> {
  return this.http.get(`${this.baseUrl}/delete_article.php?id=${id}`);
}

getClients(): Observable<any> {
  return this.http.get(`${this.baseUrl}/get_clients.php`);
}

createBon(data: any): Observable<any> {
  return this.http.post(`${this.baseUrl}/create_bon.php`, data);
}

createFacture(data: any): Observable<any> {
  return this.http.post(`${this.baseUrl}/create_facture.php`, data);
}
// CLIENTS
addClient(data: any): Observable<any> {
  return this.http.post(`${this.baseUrl}/add_client.php`, data);
}

updateClient(data: any): Observable<any> {
  return this.http.post(`${this.baseUrl}/update_client.php`, data);
}

deleteClient(id: number): Observable<any> {
  return this.http.get(`${this.baseUrl}/delete_client.php?id=${id}`);
}

}
