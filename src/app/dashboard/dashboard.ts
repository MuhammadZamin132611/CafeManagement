import { AfterViewInit, Component } from '@angular/core';
import { DashboardService } from '../services/dashboard-service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Snackbar } from '../services/snackbar';
import { GlobalConstants } from '../shared/global-constants';
import { MaterialModule } from '../shared/material.module';
import { RouterLink } from '@angular/router';

@Component({
  imports: [MaterialModule, RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard implements AfterViewInit {

  responseMessage: any;
  data: any;
  ngAfterViewInit() { }

  constructor(private dahsbordService: DashboardService,
    private ngxService: NgxUiLoaderService,
    private sncakBarService: Snackbar
  ) {
    this.ngxService.start();
    this.dashboardData();
  }

  dashboardData() {
    this.dahsbordService.getDetails().subscribe({
      next: (response: any) => {
        this.ngxService.stop();
        this.data = response;
        console.log(this.data);
      }, error: (error: any) => {
        this.ngxService.stop();
        if (error.error?.message) {
          this.responseMessage = error.error?.message;
        } else {
          this.responseMessage = GlobalConstants.genericError;
        }
        this.sncakBarService.openSnackBar(this.responseMessage, GlobalConstants.error);
      }
    })
  }

}

