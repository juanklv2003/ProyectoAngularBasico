import { Routes } from '@angular/router';
import { Ej00Introduccion } from './components/ej00-introduccion/ej00-introduccion';
import { Ej01 } from './components/ej01Interpolacion/ej01';
import { Ej02 } from './components/ej02EventBinding/ej02';
import { Ej03 } from './components/ej03RecorrerArrayNgFor/ej03';
import { Ej03B } from './components/ej03-bRecorrerArrayModerno/ej03-b';
import { Ej04 } from './components/ej04ngIf/ej04';
import { Ej04B } from './components/ej04-b_if_moderno/ej04-b';
import { Ej05 } from './components/ej05TwoWayDataBinding/ej05';
import { Ej06 } from './components/ej06PropertyBounds/ej06';
import { Ej07 } from './components/ej07CssPropertyBounds/ej07';
import { Ej08 } from './components/ej08TemplateReference/ej08';
import { Ej09 } from './components/ej09FormularioNormal/ej09';
import { Ej10 } from './components/ej10Pipes/ej10';
import { Ej13 } from './components/ej13Padre/ej13';
import { Ej12 } from './components/ej12Padre/ej12';
import { Ej11 } from './components/ej11/ej11';
import { Ejer01 } from './components/ejer01NumImparesRojos/ejer01';
import { Ej12Hijo } from './components/ej12-hijo/ej12-hijo';
import { Ejer2 } from './components/ejer02/ejer2';
import { Ej13Hijo } from './components/ej13-hijo/ej13-hijo';
import { Ej14 } from './components/ej14Api/ej14';
import { Ej14b } from './components/ej14b ApiNew/ej14b';
import { Ej18 } from './components/ej18QueryParams/ej18';
import { Ej17 } from './components/ej17UrlParams/ej17';
import { Ej16 } from './components/ej16AngularMaterial/ej16';
import { Ej15 } from './components/ej15Templates/ej15';
import { Ejer03 } from './components/ejer03IMC/ejer03';
import { Ejer4 } from './components/ejer04ApiPaises/ejer4';
import { Ej19 } from './components/ej19FormulariosReactivos/ej19';
import { Ej20A } from './components/ej20-aPipesAsync/ej20-a';
import { Ej20B } from './components/ej20-bPipeDelayStartWith/ej20-b';
import { Ej20C } from './components/ej20-cMapPipe/ej20-c';
import { Ej20D } from './components/ej20-dFromToArray/ej20-d';
import { Ej20E } from './components/ej20-ePipeTap/ej20-e';
import { Ej20H } from './components/ej20-h/ej20-h';
import { Ej20I } from './components/ej20-i/ej20-i';
import { Ej20G } from './components/ej20-g/ej20-g';
import { Ej20F } from './components/ej20-fFormControl/ej20-f';

export const routes: Routes = [
    {path: 'ej00-introduccion', component: Ej00Introduccion},
    {path: 'ej01Interpolacion', component: Ej01},
    {path: 'ej02', component: Ej02},
    {path: 'ej03', component: Ej03},
    {path: 'ej03-b', component: Ej03B},
    {path: 'ej04', component: Ej04},
    {path: 'ej04-b', component: Ej04B},
    {path: 'ej05', component: Ej05},
    {path: 'ej06', component: Ej06},
    {path: 'ej07', component: Ej07},
    {path: 'ej08', component: Ej08},
    {path: 'ej09', component: Ej09},
    {path: 'ej10', component: Ej10},
    {path: 'ej11', component: Ej11},
    {path: 'ej12Padre', component: Ej12},
    {path: 'ej12-hijo', component: Ej12Hijo},
    {path: 'ej13Padre', component: Ej13},
    {path: 'ejer01', component: Ejer01},
    {path: 'ejer2', component: Ejer2},
    {path: 'ej14', component: Ej14, runGuardsAndResolvers: 'always'},
    {path: 'ej14-b', component: Ej14b},
    {path: 'ej15', component: Ej15},
    {path: 'ej16', component: Ej16},
    {path: 'ej17/:id', component: Ej17},
    {path: 'ej18', component: Ej18},
    {path: 'ejer03', component: Ejer03},
    {path: 'ejer4', component: Ejer4},
    {path: 'ej19', component: Ej19},
    {path: 'ej20-a', component: Ej20A},
    {path: 'ej20-b', component: Ej20B},
    {path: 'ej20-c', component: Ej20C},
    {path: 'ej20-d', component: Ej20D},
    {path: 'ej20-e', component: Ej20E},
    {path: 'ej20-f', component: Ej20F},
    {path: 'ej20-g', component: Ej20G},
    {path: 'ej20-h', component: Ej20H},
    {path: 'ej20-i', component: Ej20I},
];
