import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoryService } from '../../services/category-service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Snackbar } from '../../services/snackbar';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { GlobalConstants } from '../../shared/global-constants';
import { MaterialModule } from '../../shared/material.module';
import { Category } from '../dialog/category/category';

@Component({
  imports: [MaterialModule],
  selector: 'app-manage-category',
  styleUrl: './manage-category.scss',
  templateUrl: './manage-category.html',
})
export class ManageCategory implements OnInit {
  displayedColumns: string[] = ['name', 'edit'];
  dataSource = signal<MatTableDataSource<any>>(new MatTableDataSource<any>([]));
  responseMessage: any;

  private categoryService = inject(CategoryService);
  private ngxService = inject(NgxUiLoaderService);
  private dialog = inject(MatDialog);
  private snackbarService = inject(Snackbar);
  private router = inject(Router);

  ngOnInit(): void {
    this.ngxService.start();
    this.tableData();
  }

  tableData() {
    this.categoryService.getCategory().subscribe({
      next: (response: any) => {
        this.ngxService.stop();
        this.dataSource.set(new MatTableDataSource(response));
      },
      error: (error: any) => {
        this.ngxService.stop();
        if (error.error?.message) {
          this.responseMessage = error.error?.message;
        } else {
          this.responseMessage = GlobalConstants.genericError;
        }
        this.snackbarService.openSnackBar(this.responseMessage, GlobalConstants.error);
      }
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource().filter = filterValue.trim().toLowerCase();
  }

  handleAddAction() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = {
      action: 'Add'
    };
    dialogConfig.width = '850px';
    const dialogRef = this.dialog.open(Category, dialogConfig);
    this.router.events.subscribe(() => {
      dialogRef.close();
    });
    dialogRef.componentInstance.onAddCategory.subscribe({
      next: () => {
        this.tableData();
      }
    });
  }

  handleEditAction(values: any) {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = {
      action: 'Edit',
      data: values
    };
    dialogConfig.width = '850px';
    const dialogRef = this.dialog.open(Category, dialogConfig);
    this.router.events.subscribe(() => {
      dialogRef.close();
    });
    dialogRef.componentInstance.onEditCategory.subscribe({
      next: () => {
        this.tableData();
      }
    });
  }
}