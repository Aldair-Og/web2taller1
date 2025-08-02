import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home.component';
import { ProductosService } from './services/productos.service';
import { ProductosComponent } from './components/productos/productos.component';
import { ActualizarProductoComponent } from './components/actualizar-producto/actualizar-producto.component';
import { NosotrosComponent } from './components/nosotros/nosotros.component';
import { ContactoComponent } from './components/contacto/contacto.component';
import { SuscripcionComponent } from './components/suscripcion/suscripcion.component';
import { FormularioProductoComponent } from './components/formulario-producto/formulario-producto.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'productos', component: ProductosComponent },
  { path: 'productos/nuevo', component: FormularioProductoComponent },
  { path: 'productos/:id', component: ActualizarProductoComponent },
  { path: 'nosotros', component: NosotrosComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: 'suscripcion', component: SuscripcionComponent },
  {path: '**', redirectTo: '', pathMatch: 'full'}
];
