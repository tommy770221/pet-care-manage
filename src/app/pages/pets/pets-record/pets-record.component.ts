import { Component } from '@angular/core';
import { faBookmark, faEnvelope, faChartSimple, faCartShopping, faUserPlus, faChartPie } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-pets-record',
  templateUrl: './pets-record.component.html',
  styleUrl: './pets-record.component.scss'
})
export class PetsRecordComponent {

        faBookmark = faBookmark;
        faEnvelope = faEnvelope;
        faChartSimple = faChartSimple;
        faCartShopping = faCartShopping;
        faUserPlus = faUserPlus;
        faChartPie = faChartPie;

}
