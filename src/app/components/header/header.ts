import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostListener, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';

interface NavLink {
  label: string;
  anchor: string;
}

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  readonly navLinks = signal<NavLink[]>([
    { label: 'Inicio', anchor: '#hero' },
    { label: 'Servicios', anchor: '#services' },
    { label: 'Proyectos', anchor: '#projects' },
    { label: 'Contacto', anchor: '#contact' },
  ]);

  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.scrolled.set(window.scrollY > 60);
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      const isScrolled = window.scrollY > 60;
      if (isScrolled !== this.scrolled()) {
        this.scrolled.set(isScrolled);
        if (!isScrolled) {
          this.menuOpen.set(false);
        }
      }
    }
  }

  scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  toggleMenu(): void {
    this.menuOpen.update(v => !v);
  }
}
