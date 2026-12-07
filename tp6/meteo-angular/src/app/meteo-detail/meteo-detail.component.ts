import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MeteoService } from '../services/meteo.service';

@Component({
  selector: 'app-meteo-detail',
  templateUrl: './meteo-detail.component.html',
  styleUrls: ['./meteo-detail.component.css']
})
export class MeteoDetailComponent implements OnInit {

  cityName: string = '';
  weather: any;
  previsions: any;

  constructor(
    private route: ActivatedRoute,
    private meteoService: MeteoService
  ) {}

  ngOnInit(): void {
    this.cityName = this.route.snapshot.params['name'];

    this.meteoService.getMeteo(this.cityName).subscribe({
      next: (data) => {
        this.weather = data;
        console.log('Données météo :', data);
      },
      error: (error) => {
        console.error('Erreur météo :', error);
      }
    });
    this.meteoService.getPrevisions(this.cityName).subscribe({
  next: (data) => {
    this.previsions = data;
    console.log('Prévisions météo :', data);
  },
  error: (error) => {
    console.error('Erreur prévisions :', error);
  }
});
  }
}