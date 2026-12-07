import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MeteoService {

  private apiKey = 'f015daa163fad2b53cdaea6c81ca10e0';

  constructor(private http: HttpClient) { }

  getMeteo(city: string): Observable<any> {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=fr&appid=${this.apiKey}`;

    return this.http.get<any>(url);
  }
  getPrevisions(city: string): Observable<any> {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&lang=fr&appid=${this.apiKey}`;

  return this.http.get<any>(url);
}
}