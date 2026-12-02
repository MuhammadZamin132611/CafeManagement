import { Component, inject, OnInit, signal } from '@angular/core';
import { MaterialModule } from '../../shared/material.module';
import { MatTableDataSource } from '@angular/material/table';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '../../services/category-service';
import { ProductService } from '../../services/product-service';
import { Snackbar } from '../../services/snackbar';
import { BillService } from '../../services/bill-service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { GlobalConstants } from '../../shared/global-constants';
import { saveAs } from 'file-saver';

@Component({
  imports: [MaterialModule, ReactiveFormsModule],
  selector: 'app-manage-order',
  styleUrl: './manage-order.scss',
  templateUrl: './manage-order.html',
})
export class ManageOrder implements OnInit {

  displayedColumns: string[] = ['name', 'category', 'price', 'quantity', 'total', 'edit'];
  dataSource = signal<MatTableDataSource<any>>(new MatTableDataSource<any>([]));
  manageOrderForm!: FormGroup;
  categorys: any = [];
  products: any = [];
  price: any;
  totalAmount: number = 0;
  responseMessage: any;

  private formBuilder = inject(FormBuilder);
  private categoryService = inject(CategoryService);
  private productService = inject(ProductService);
  private snackbarService = inject(Snackbar);
  private billService = inject(BillService);
  private ngxService = inject(NgxUiLoaderService);

  ngOnInit(): void {
    this.ngxService.start();
    this.getCategorys();

    this.manageOrderForm = this.formBuilder.group({
      name: [null, [Validators.required, Validators.pattern(GlobalConstants.nameRegex)]],
      email: [null, [Validators.required, Validators.pattern(GlobalConstants.emailRegex)]],
      contactNumber: [null, [Validators.required, Validators.pattern(GlobalConstants.contactNumberRegex)]],
      paymentMethod: [null, [Validators.required]],
      category: [null, [Validators.required]],
      product: [null, [Validators.required]],
      price: [null, [Validators.required]],
      quantity: [null, [Validators.required]],
      total: [0, [Validators.required]],

    })
  }

  getCategorys() {
    this.categoryService.getFilteredCategorys().subscribe({
      next: (response: any) => {
        this.ngxService.stop();
        this.categorys = response;
      }, error: (error: any) => {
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

  getProductsByCategory(values: any) {
    this.productService.getProductByCategory(values.id).subscribe({
      next: (response: any) => {
        this.products = response;
        this.manageOrderForm.controls['price'].setValue('');
        this.manageOrderForm.controls['quantity'].setValue('');
        this.manageOrderForm.controls['total'].setValue(0);
      }, error: (error: any) => {
        if (error.error?.message) {
          this.responseMessage = error.error?.message;
        } else {
          this.responseMessage = GlobalConstants.genericError;
        }
        this.snackbarService.openSnackBar(this.responseMessage, GlobalConstants.error);
      }
    });
  }

  getProductDetails(value: any) {
    this.productService.getById(value.id).subscribe({
      next: (response: any) => {
        this.price = response.price;
        this.manageOrderForm.controls['price'].setValue(response.price);
        this.manageOrderForm.controls['quantity'].setValue('1');
        this.manageOrderForm.controls['total'].setValue(this.price * 1);
      }, error: (error: any) => {
        if (error.error?.message) {
          this.responseMessage = error.error?.message;
        } else {
          this.responseMessage = GlobalConstants.genericError;
        }
        this.snackbarService.openSnackBar(this.responseMessage, GlobalConstants.error);
      }
    });
  }

  setQuantity(value: any) {
    var temp = this.manageOrderForm.controls['quantity'].value;
    if (temp > 0) {
      this.manageOrderForm.controls['total'].setValue(this.manageOrderForm.controls['quantity'].value * this.manageOrderForm.controls['price'].value);
    } else if (temp != '') {
      this.manageOrderForm.controls['quantity'].setValue('1');
      this.manageOrderForm.controls['total'].setValue(this.manageOrderForm.controls['quantity'].value * this.manageOrderForm.controls['price'].value);
    }
  }

  validateProductAdd() {
    if (this.manageOrderForm.controls['total'].value === 0 ||
      this.manageOrderForm.controls['total'].value === null ||
      this.manageOrderForm.controls['quantity'].value <= 0) {
      return true;
    }
    else {
      return false;
    }
  }

  validateSubmit() {
    if (this.totalAmount === 0 ||
      this.manageOrderForm.controls['name'].value === null ||
      this.manageOrderForm.controls['email'].value === null ||
      this.manageOrderForm.controls['contactNumber'].value === null ||
      this.manageOrderForm.controls['paymentMethod'].value === null) {
      return true;
    } else
      return false;
  }

  // add() {
  //   var formData = this.manageOrderForm.value;
  //   var profuctName = this.dataSource().find((e: { id: number }) => e.id === formData.product.id);
  //   if(profuctName === undefined){
  //     this.totalAmount = this.totalAmount + formData.total;
  //     this.dataSource().push({id:formData.product.id, name:formData.product.name, category:formData.category.name, quantity:formData.quantity, price: formData.price, total:formData.total});
  //     this.dataSource() = [...this.dataSource()];
  //     this.snackbarService.openSnackBar(GlobalConstants.productAdded, 'success');
  //   }else{
  //     this.snackbarService.openSnackBar(GlobalConstants.productExistError, GlobalConstants.error);
  //   }
  // }

  add() {
    const formData = this.manageOrderForm.value;
    const currentData = this.dataSource().data;
    const productName = currentData.find((e: { id: number }) => e.id === formData.product.id);

    if (productName === undefined) {
      this.totalAmount = this.totalAmount + formData.total;
      const updatedData = [
        ...currentData,
        {
          id: formData.product.id,
          name: formData.product.name,
          category: formData.category.name,
          quantity: formData.quantity,
          price: formData.price,
          total: formData.total
        }
      ];
      this.dataSource.set(new MatTableDataSource(updatedData));
      this.snackbarService.openSnackBar(GlobalConstants.productAdded, 'success');
    } else {
      this.snackbarService.openSnackBar(GlobalConstants.productExistError, GlobalConstants.error);
    }
  }

  handleDeleteAction(value: any, element: any) {
    this.totalAmount = this.totalAmount - element.total;
    const updatedData = this.dataSource().data.filter((_, index) => index !== value);
    this.dataSource.set(new MatTableDataSource(updatedData));
  }

  submitAction() {
    const formData = this.manageOrderForm.value;
    const data = {
      name: formData.name,
      email: formData.email,
      contactNumber: formData.contactNumber,
      paymentMethod: formData.paymentMethod,
      totalAmount: this.totalAmount.toString(),
      productDetails: JSON.stringify(this.dataSource().data),
    };

    this.ngxService.start();
    this.billService.generateReport(data).subscribe({
      next: (response: any) => {
        this.downloadFile(response?.uuid);
        this.manageOrderForm.reset();
        this.dataSource.set(new MatTableDataSource<any>([]));
        this.totalAmount = 0;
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

  downloadFile(fileName: any) {
    var data = {
      uuid: fileName
    }

    this.billService.getPdf(data).subscribe({
      next: (response: any) => {
        saveAs(response, fileName + '.pdf');
        this.ngxService.stop();
      }
    })
  }
}
