/* eslint-disable @typescript-eslint/ban-types */
import { Component, OnInit } from '@angular/core';
import { ChartDataSets, ChartOptions, ChartTooltipOptions, ChartType } from 'chart.js';
import { MultiDataSet, Label, Color } from 'ng2-charts';

@Component({
  selector: 'kyc-dashboard-container',
  templateUrl: './dashboard-container.component.html',
  styleUrls: ['./dashboard-container.component.scss']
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
    responsive: false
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

  // Doughnut
  public doughnutChartColors: any[] = [
    { 
      backgroundColor:[ "#4E4E53","#3BBF82", "#3C3C3C"]},

    ];
    public doughnutChartColors2: any[] = [
      { 
        backgroundColor:[ "#4E4E53", "#F3EAA1"]},
  
      ];
  public doughnutChartLabels: Label[] = ['Free', 'Used'];
  public doughnutChartData: MultiDataSet = [
    [3800, 1326],
  ];
  public doughnutChartData2: MultiDataSet = [
    [56, 44],
  ];
  public doughnutChartData3: MultiDataSet = [
    [48, 72],
  ];
  public doughnutChartData4: MultiDataSet = [
    [13625, 18735],
  ];
  public doughnutChartType: ChartType = 'doughnut';
  public doughnutChartOptions: ChartOptions = {
    responsive: false,
  };

  public lineChartData: ChartDataSets[] = [
    { data: [60, 60, 60, 60, 60, 60, 60], label: 'Series A' },
    { data: [40, 40, 40, 40, 40, 40, 40], label: 'Series B' },
    { data: [90, 90, 90, 90, 90, 90, 90], label: 'Series C', yAxisID: 'y-axis-1' }
  ];
  public lineChartLabels: Label[] = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];
  public lineChartOptions: (ChartOptions & { annotation: any }) = {
    responsive: false,
    scales: {
      // We use this empty structure as a placeholder for dynamic theming.
      xAxes: [{}],
      yAxes: [
        {
          id: 'y-axis-0',
          position: 'left',
        },
        {
          id: 'y-axis-1',
          position: 'right',
          gridLines: {
            color: 'rgba(255,0,0,0.3)',
          },
          ticks: {
            fontColor: 'red',
          }
        }
      ]
    },
    annotation: {
      annotations: [
        {
          type: 'line',
          mode: 'vertical',
          scaleID: 'x-axis-0',
          value: 'March',
          borderColor: 'orange',
          borderWidth: 2,
          label: {
            enabled: true,
            fontColor: 'orange',
            content: 'LineAnno'
          }
        },
      ],
    },
  };
  public lineChartColors: Color[] = [
    { // grey
      backgroundColor: 'rgba(148,159,177,0.2)',
      borderColor: 'rgba(148,159,177,1)',
      pointBackgroundColor: 'rgba(148,159,177,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(148,159,177,0.8)'
    },
    { // dark grey
      backgroundColor: 'rgba(77,83,96,0.2)',
      borderColor: 'rgba(77,83,96,1)',
      pointBackgroundColor: 'rgba(77,83,96,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(77,83,96,1)'
    },
    { // red
      backgroundColor: 'rgba(255,0,0,0.3)',
      borderColor: 'red',
      pointBackgroundColor: 'rgba(148,159,177,1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(148,159,177,0.8)'
    }
  ];
  public lineChartLegend = false;
  public lineChartType: ChartType = 'line';




  // events
  public chartClicked({ event, active }: { event: MouseEvent, active: {}[] }): void {
    console.log(event, active);
  }

  public chartHovered({ event, active }: { event: MouseEvent, active: {}[] }): void {
    console.log(event, active);
  }

}
