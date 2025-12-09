import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './incident-report.html',
  styleUrls: ['./incident-report.css']
})


export class IncidentReport {
  title = signal('Incident Report');


  date: string = '';
  location = signal('');
  incidentType = signal('');
  damageLevel = signal('');
  remarks = signal('');


  incidents: any[] = [];


  constructor(private firestore: Firestore) {
      const disaster_incidents = collection(this.firestore, 'incidents');
        collectionData(disaster_incidents, { idField: 'id' }).subscribe(data => {this.incidents = data;});
  }


  addIncident() {
    const date = this.date;
    const location = this.location();
    const incidentType = this.incidentType();
    const damageLevel = this.damageLevel();
    const remarks = this.remarks();


    if (date && location) {
      const disaster_incidents = collection(this.firestore, 'incidents');
      addDoc(disaster_incidents, { date, location, incidentType, damageLevel, remarks});
      this.date = '';
      this.location.set('');
      this.incidentType.set('');
      this.damageLevel.set('');
      this.remarks.set('');
    }
  }


  deleteIncident(id: string) {
    const incidentDoc = doc(this.firestore, `incidents/${id}`);
    deleteDoc(incidentDoc);
  }


  updateIncident(id: string, newDate: Date, newLocation: string, newIncidentType: string,
    newDamageLevel: string, newRemarks: string) {
    const incidentDoc = doc(this.firestore, `incidents/${id}`);
    updateDoc(incidentDoc, { date: newDate, location: newLocation, incidentType: newIncidentType,
      damageLevel: newDamageLevel, remarks: newRemarks});
  }
}
