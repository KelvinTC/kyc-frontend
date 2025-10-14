import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'kyc-dashboard-container',
  templateUrl: './dashboard-container.component.html',
  styleUrls: ['./dashboard-container.component.css']
})
export class DashboardContainerComponent {

  public chartColors: any[] = [
    { 
      backgroundColor:"#419A1C",
     },
     {backgroundColor: "#67AE49"},
     {backgroundColor: "#85BE6E"}, 
     {backgroundColor: "#95C680"}
    ];
  public barChartOptions = {
    scaleShowVerticalLines: false,
    responsive: true
  };
  // public barChartLabels = [''];
  public barChartType = 'horizontalBar';
  public barChartLegend = true;
  public barChartData = [
    {data: [89, 38, 65, 39, 66, 17, 80], label: 'Group Loans'},
    {data: [80, 38, 65, 39, 66, 17, 80], label: 'Salary Based Loans'},
    {data: [75, 49, 89, 31, 86, 35, 50], label: 'Consumer loans'},
    {data: [65, 49, 89, 31, 86, 35, 50], label: 'Agriculture Loans'}
    
  ];

}
