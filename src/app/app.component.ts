import {Component, OnInit} from '@angular/core';
import {Router, Event, NavigationEnd} from '@angular/router';
import {environment} from 'environments/environment';
import {GoogleAnalyticsService} from 'ngx-google-analytics';
import {TranslateService} from "@ngx-translate/core";
import { distinctUntilChanged } from 'rxjs';
declare let ga: Function;

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
    constructor(
        private router: Router,
        protected $gaService: GoogleAnalyticsService,
        public translate: TranslateService
    ) {
        this.router.events.subscribe((event: Event) => {
            if (
                event instanceof NavigationEnd &&
                environment.NODE_ENV === 'production'
            ) {
                this.$gaService.pageView("/#/"+event.urlAfterRedirects);
                console.log('pageView: ', event.urlAfterRedirects);
                ga('set', 'page', event.urlAfterRedirects);
                ga('send', 'pageview');
            }
        });
      const browserLang = navigator.language;
      const userLang=localStorage.getItem('lan');
      const langs=['en', 'zh-TW','id','ja','vi']
      console.log('browserLang: ',browserLang);
      console.log('userLang: ',userLang);
      translate.addLangs(langs);
      if(userLang && langs.includes(userLang)){
        console.log('use user lang : ',userLang);
        translate.setDefaultLang(userLang);
      }else{
        console.log('use browser Lang: ',browserLang);
        console.log('use browser Lang: (user)',userLang);
        if(langs.includes(browserLang)){
          localStorage.setItem('lan', browserLang);
          translate.setDefaultLang(browserLang);
        }else{
          localStorage.setItem('lan', 'en');
          translate.setDefaultLang('en');
        }
      }

    }

    ngOnInit() {
      
    }
}
