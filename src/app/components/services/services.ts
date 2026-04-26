import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

export interface Service {
  emoji: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesComponent {
  readonly services = signal<Service[]>([
    {
      emoji: '🏛️',
      title: 'Diseño Arquitectónico',
      description:
        'Proyectos habitacionales, comerciales e institucionales con enfoque en funcionalidad, estética y sostenibilidad.',
    },
    {
      emoji: '🏙️',
      title: 'Urbanismo',
      description:
        'Planificación de espacios urbanos que integran movilidad, medio ambiente y calidad de vida.',
    },
    {
      emoji: '🛋️',
      title: 'Diseño de Interiores',
      description:
        'Espacios interiores que equilibran la identidad del cliente con la eficiencia del uso del espacio.',
    },
    {
      emoji: '📐',
      title: 'Consultoría Técnica',
      description:
        'Asesoría en normativas, factibilidades y revisión de proyectos para garantizar cumplimiento legal.',
    },
  ]);
}
