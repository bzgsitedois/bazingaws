import {AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {CarouselModule} from "primeng/carousel";
import {NgOptimizedImage} from "@angular/common";

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss',
  standalone: true,
  imports: [
    CarouselModule,
    NgOptimizedImage
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})


export class InicioComponent implements AfterViewInit{
  maskApplied = false;
  filterApplied = false;
  products = [
    { name: 'Camisa Modelo 1', image: 'assets/imagemcamisa1.png' },
    { name: 'Camisa Modelo 2', image: 'assets/imagemcamisa.png' }
  ];
  ngAfterViewInit() {
    setTimeout(() => {
      this.maskApplied = true;
    }, 3000);
  }

  onCarouselChange() {
    this.maskApplied = false;

    setTimeout(() => {
      this.maskApplied = true;
    }, 3000);
  }




  constructor() {}
}
