import { Component } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { FormGroup, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { faBookmark, faEnvelope, faChartSimple, faCartShopping, faUserPlus, faChartPie } from '@fortawesome/free-solid-svg-icons';
import { FireStoreService } from '@services/fire-store.service';

@Component({
  selector: 'app-pets-management',
  templateUrl: './pets-management.component.html',
  styleUrl: './pets-management.component.scss'
})
export class PetsManagementComponent {
      faBookmark = faBookmark;
      faEnvelope = faEnvelope;
      faChartSimple = faChartSimple;
      faCartShopping = faCartShopping;
      faUserPlus = faUserPlus;
      faChartPie = faChartPie;

      petForm!: FormGroup;
  petId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private angularFirestore: AngularFirestore,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.petForm = this.fb.group({
      name: [''],
      type: ['dog'],
      breed: [''],
      birthday: [''],
      photoUrl: ['']
    });

    this.petId = this.route.snapshot.paramMap.get('id');
    
  }

  savePet() {
    
  }

}
