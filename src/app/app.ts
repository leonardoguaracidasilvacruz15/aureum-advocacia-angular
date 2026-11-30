import { Component } from '@angular/core';

import { Header } from './components/header/header';
import { Main } from './components/main/main';
import { Sobre } from './components/sobre/sobre';
import { Areas } from './components/areas/areas';
import { Contato } from './components/contato/contato';
import { Footer } from './components/footer/footer';

@Component({
    selector: 'app-root',
    imports: [Header, Main, Sobre,Areas,Contato,Footer],
    templateUrl: './app.html',
    styleUrl: './app.scss'
})
export class App {

}