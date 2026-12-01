import { Component, EventEmitter, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MaterialModule } from '../../../shared/material.module';

@Component({
  imports: [MaterialModule],
  selector: 'app-confirmation',
  styleUrl: './confirmation.scss',
  templateUrl: './confirmation.html',
})
export class Confirmation implements OnInit {
  onEmitStatusChange = new EventEmitter();
  details:any ={};
  public dialogData = inject<any>(MAT_DIALOG_DATA);

  constructor(){}

  ngOnInit(): void {
    if(this.dialogData && this.dialogData.confirmation) {
      this.details = this.dialogData;
    }
  }

  handleChangeAction(){
    this.onEmitStatusChange.emit();
  }
}
