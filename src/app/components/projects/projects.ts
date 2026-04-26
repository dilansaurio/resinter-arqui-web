import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, HostListener, inject, PLATFORM_ID, signal } from '@angular/core';

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  year: number;
  location: string;
  images: string[];
  imageAlt: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  private readonly platformId = inject(PLATFORM_ID);

  readonly selectedProject = signal<Project | null>(null);
  readonly activeImageIndex = signal(0);

  openModal(project: Project): void {
    this.activeImageIndex.set(0);
    this.selectedProject.set(project);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'hidden';
    }
  }

  closeModal(): void {
    this.selectedProject.set(null);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selectedProject()) {
      this.closeModal();
    }
  }

  readonly projects = signal<Project[]>([
    {
      id: 1,
      title: 'Casa Montaña',
      subtitle: 'Residencia unifamiliar en ladera',
      description: 'Un refugio contemporáneo integrado al paisaje andino. Diseñada para aprovechar las vistas panorámicas y la luz natural, esta residencia combina materiales locales con una arquitectura de líneas puras y espacios fluidos que dialogan con el entorno natural.',
      category: 'Residencial',
      year: 2024,
      location: 'Cajamarca, Perú',
      imageAlt: 'Vista exterior de Casa Montaña, residencia unifamiliar en ladera',
      images: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=500&fit=crop',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      ],
    },
    {
      id: 2,
      title: 'Centro Cívico Norte',
      subtitle: 'Equipamiento cultural y espacio público',
      description: 'Un edificio de escala urbana que articula lo público y lo privado. La plaza central actúa como corazón del proyecto, generando flujos peatonales y actividades comunitarias en un contexto de alta densidad.',
      category: 'Institucional',
      year: 2024,
      location: 'Lima, Perú',
      imageAlt: 'Fachada del Centro Cívico Norte con plaza pública',
      images: [
        'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&h=500&fit=crop',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop',
      ],
    },
    {
      id: 3,
      title: 'Oficinas Roca',
      subtitle: 'Espacios de trabajo contemporáneo',
      description: 'Una propuesta de oficinas flexibles y sostenibles diseñada para promover la colaboración y el bienestar laboral. Los espacios abiertos se alternan con zonas de concentración, creando un ecosistema de trabajo dinámico.',
      category: 'Comercial',
      year: 2023,
      location: 'Miraflores, Lima',
      imageAlt: 'Interior de espacios de trabajo en Oficinas Roca',
      images: [
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&h=500&fit=crop',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=400&h=300&fit=crop',
      ],
    },
    {
      id: 4,
      title: 'Conjunto Residencial Valle Verde',
      subtitle: 'Vivienda colectiva en entorno natural',
      description: 'Un conjunto habitacional que reinterpreta el concepto de comunidad. Las unidades se organizan en torno a jardines compartidos y equipamientos comunes, generando una vida vecinal activa y sostenible.',
      category: 'Residencial',
      year: 2023,
      location: 'Chorrillos, Lima',
      imageAlt: 'Vista aérea del conjunto residencial Valle Verde',
      images: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=500&fit=crop',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
      ],
    },
    {
      id: 5,
      title: 'Biblioteca Comunitaria',
      subtitle: 'Espacio de cultura y conocimiento',
      description: 'Una biblioteca de escala barrial que activa la vida comunitaria. La luz natural es el elemento estructurador del diseño, creando ambientes acogedores para la lectura y el aprendizaje colectivo.',
      category: 'Institucional',
      year: 2022,
      location: 'San Borja, Lima',
      imageAlt: 'Sala de lectura de la Biblioteca Comunitaria con iluminación natural',
      images: [
        'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=500&fit=crop',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1568667256549-094345857637?w=400&h=300&fit=crop',
      ],
    },
    {
      id: 6,
      title: 'Hotel Boutique Barranco',
      subtitle: 'Hospitalidad de autor en el corazón cultural',
      description: 'Un hotel que celebra la identidad del distrito más bohemio de Lima. La arquitectura rescata la memoria de la casona republicana y la transforma en una experiencia de hospitalidad contemporánea y sensible.',
      category: 'Hotelero',
      year: 2022,
      location: 'Barranco, Lima',
      imageAlt: 'Patio central del Hotel Boutique Barranco',
      images: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=500&fit=crop',
        'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop',
      ],
    },
  ]);
}
