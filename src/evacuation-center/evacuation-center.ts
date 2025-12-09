import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './evacuation-center.html',
  styleUrls: ['./evacuation-center.css']
})

export class EvacuationCenter {
  title = signal('Evacuation Centers');

  centerName = signal('');
  barangay = signal('');
  capacity = signal<number | null>(null);
  currentPopulation = signal<number | null>(null);
  status = signal('');

  centers: any[] = [];

  constructor(private firestore: Firestore) {
      const evacuation_centers = collection(this.firestore, 'centers');
        collectionData(evacuation_centers, { idField: 'id' }).subscribe(data => {this.centers = data;});
  }

  addCenter() {
    const centerName = this.centerName;
    const barangay = this.barangay();
    const capacity = this.capacity();
    const currentPopulation = this.currentPopulation();
    const status = this.status();

    if (barangay && capacity) {
      const evacuation_centers = collection(this.firestore, 'centers');
      addDoc(evacuation_centers, { centerName, barangay, capacity, currentPopulation, status});
      this.centerName.set('');
      this.barangay.set('');
      this.capacity.set(null);
      this.currentPopulation.set(null);
      this.status.set('');
    }
  }

  deleteCenter(id: string) {
    const centerDoc = doc(this.firestore, `centers/${id}`);
    deleteDoc(centerDoc);
  }

  updateCenter(id: string, newCenterName: string, newBarangay: string, newCapacity: number,
    newCurrentPopulation: number, newStatus: string) {
    const centerDoc = doc(this.firestore, `centers/${id}`);
    updateDoc(centerDoc, { centerName: newCenterName, barangay: newBarangay, capacity: newCapacity,
      currentPopulation: newCurrentPopulation, status: newStatus});
  }
}
