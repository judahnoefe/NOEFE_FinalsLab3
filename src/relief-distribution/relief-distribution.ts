import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from
'@angular/fire/firestore';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './relief-distribution.html',
  styleUrls: ['./relief-distribution.css']
})


export class ReliefDistribution {
  title = signal('Relief Distribution');


  date: string = '';
  barangay = signal('');
  numberOfFamilies = signal('');
  reliefItems = signal('');
  distributedBy = signal('');


  reliefs: any[] = [];


  constructor(private firestore: Firestore) {
      const relief_distribution = collection(this.firestore, 'reliefs');
        collectionData(relief_distribution, { idField: 'id' }).subscribe(data => {this.reliefs = data;});
  }


  addRelief() {
    const date = this.date;
    const barangay = this.barangay();
    const numberOfFamilies = this.numberOfFamilies();
    const reliefItems = this.reliefItems();
    const distributedBy = this.distributedBy();


    if (date && barangay) {
      const relief_distribution = collection(this.firestore, 'reliefs');
      addDoc(relief_distribution, { date, barangay, numberOfFamilies, reliefItems, distributedBy});
      this.date = '';
      this.barangay.set('');
      this.numberOfFamilies.set('');
      this.reliefItems.set('');
      this.distributedBy.set('');
    }
  }


  deleteRelief(id: string) {
    const reliefDoc = doc(this.firestore, `reliefs/${id}`);
    deleteDoc(reliefDoc);
  }


  updateRelief(id: string, newDate: Date, newBarangay: string, newNumberOfFamilies: string,
    newReliefItems: string, newDistributedBy: string) {
    const reliefDoc = doc(this.firestore, `reliefs/${id}`);
    updateDoc(reliefDoc, { date: newDate, barangay: newBarangay, numberOfFamilies: newNumberOfFamilies,
      reliefItems: newReliefItems, distributedBy: newDistributedBy});
  }
}
