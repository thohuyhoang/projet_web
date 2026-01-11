import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Grids } from './components/grids/grids';
import { Menu } from './components/menu/menu';

export const routes: Routes = [
  {path: 'grids' ,component : Grids},
  {path: 'menu', component : Menu},
  { path: '', redirectTo: 'menu', pathMatch: 'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }