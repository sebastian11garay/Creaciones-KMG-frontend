import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BehaviorSubject, catchError, map, Observable, switchMap, tap } from 'rxjs';
import { HttpCategory } from '../../../../core/services/http-category';
import { AsyncPipe } from '@angular/common';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-category-list',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './category-list.html',
  styleUrl: './category-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CategoryList {
  //CREAMOS UN ATRIBUTO DE TIPO OBSERVAVLE DE FORMA MANUAL
  public categories$: Observable<any[]> = new Observable<any[]>();

  //DEFINE UN TRIGGER (DISPARADDOR PARA DATOS ACTUALIZADOS)
  private refresTriggers$ = new BehaviorSubject(undefined)

  constructor(
    private httpCategory: HttpCategory,
    private router: Router

  ) { }


  //USAMOS EL HOOL DEL CLICLO DE VIDA QUE AVISA QUE SE ESTA INICIALIZANDO EL COMPONENTE
  ngOnInit() {

    this.categories$ = this.refresTriggers$.pipe(
      switchMap(() => this.httpCategory.getCategories()),
      tap(data => console.info(data))
    );


    //     map (data => {
    //       return data.data;
    //     }),
    //     catchError (err => {
    //       return of ([])
    //     })

    // )};
  }

  loadData() {
    this.refresTriggers$.next(undefined);
  }

  OnDelete(id: string) {
    console.info(`Elimina la categoria${id}`);

    this.httpCategory.deleteCategoryBiId(id).subscribe({
      next: data => {
        console.log(data);
        this.loadData();
      },
      error: error => {
        console.error(error);
      }
    });

  }

  OnEdit(id: string) {

    console.info(`Edita la categoria${id}`);
    this.router.navigateByUrl('/dashboard/category/edit/' + id);
    // this.router.navigateByUrl( `/dasboard/category/edit/${ id }` );
    // this.router.navigate([ '/dasboard/category/edit/', id ]);
    // this.router.navigate([ '/dasboard','category', 'edit', id ]);

  }
}

