import { Component, effect, signal, Type, ChangeDetectionStrategy, HostListener, AfterViewInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatIcon, MatIconRegistry } from '@angular/material/icon';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatOption } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { AboutMeComponent } from './components/about-me/about-me.component';
import { ExperiencesComponent } from './components/experiences/experiences.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { EducationComponent } from './components/education/education.component';
import { ContactComponent } from './components/contact/contact.component';
import { LinksComponent } from './components/links/links.component';
import { NgComponentOutlet } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import svgIcons from '../assets/json/svg-icons.json';
import AOS from 'aos';

@Component({
    selector: 'app-root',
    imports: [
        RouterOutlet,
        MatButtonModule,
        MatDivider,
        MatIcon,
        MatCheckbox,
        MatFormField,
        MatSelectModule,
        MatLabel,
        MatOption,
        AboutMeComponent,
        ExperiencesComponent,
        ProjectsComponent,
        EducationComponent,
        ContactComponent,
        LinksComponent,
        NgComponentOutlet,
    ],
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit {
  darkTheme = signal(localStorage.getItem('theme') === 'dark');
  currentSection = signal('about-me');
  year = new Date().getFullYear();

  name = 'Selsa Pingardi';
  job = 'Frontend Developer';
  description =
    'I design and develop responsive websites, web applications, and mobile applications.';
  sections: { title: string; id: string; component: Type<unknown> }[] = [
    { title: 'about me', id: 'about-me', component: AboutMeComponent },
    {
      title: 'experiences',
      id: 'experiences',
      component: ExperiencesComponent,
    },
    { title: 'projects', id: 'projects', component: ProjectsComponent },
    { title: 'education', id: 'education', component: EducationComponent },
  ];

  constructor(iconRegistry: MatIconRegistry, sanitizer: DomSanitizer) {
    iconRegistry.setDefaultFontSetClass('material-icons-round');
    svgIcons.forEach((icon) => {
      iconRegistry.addSvgIconLiteral(
        icon.name,
        sanitizer.bypassSecurityTrustHtml(icon.svg)
      );
    });
    effect(() => {
      localStorage.setItem('theme', this.darkTheme() ? 'dark' : 'light');
      document.body.classList.toggle('dark', this.darkTheme());
    });
  }

  ngOnInit() {
    AOS.init({
      disable: window.innerWidth < 768,
    });
    AOS.refresh();
  }

  ngAfterViewInit() {
    this.updateActiveSection();
  }

  // Active section = the last one whose top has passed 30% of the viewport.
  // At the bottom of the page the last section is forced active, because a
  // short final section can never scroll up that far.
  @HostListener('window:scroll')
  @HostListener('window:resize')
  updateActiveSection() {
    const atBottom =
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 2;
    let active = this.sections[0].id;
    if (atBottom) {
      active = this.sections[this.sections.length - 1].id;
    } else {
      const line = window.innerHeight * 0.3;
      for (const section of this.sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= line) {
          active = section.id;
        }
      }
    }
    if (active !== this.currentSection()) {
      this.currentSection.set(active);
    }
  }

  scroll(el: string) {
    document.getElementById(el)?.scrollIntoView({ behavior: 'smooth' });
  }
}
