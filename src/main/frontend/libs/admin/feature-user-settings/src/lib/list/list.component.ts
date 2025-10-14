import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {Location } from '@angular/common';

@Component({
  selector: 'kyc-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent{
  public listTitles: string[] = ['users','groups','tenants','permissions','password-policy'];
  constructor(
    public location: Location
  ) { }



  getTitle(){
    let titlee = this.location.prepareExternalUrl(this.location.path());
    let titlees ='';
    if(titlee.charAt(0) === '#'){
        titlee = titlee.slice( 1 );
        titlees = titlee.split('/')[2]
        
    }



    for(let item = 0; item < this.listTitles.length; item++){
        if(this.listTitles[item] === titlees){
          if(this.listTitles[item] === 'password-policy')
          {
            return 'Password Policy'
          }else{
            return this.listTitles[item] +' '+ 'List';
          }
            
        }
       
    }
    return '';
  }


}
