import { render as representar, screen as pantalla } from '@testing-library/react';
import { describe as describir, expect as esperar, it as probar } from 'vitest';
import PaginaInicio from './page';

describir('Página de inicio', () => {
  probar(
    'presenta una única promesa principal y aclara el estado de la comunidad',
    () => {
      representar(<PaginaInicio />);

      esperar(pantalla.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      esperar(
        pantalla.getByRole('heading', { name: 'Un buen café merece compartirse.' }),
      ).toBeVisible();
      esperar(
        pantalla.getByText(/Los intercambios, las catas y el asistente llegarán/),
      ).toBeVisible();
      esperar(pantalla.getByText('16 g de café · 250 ml de agua')).toBeVisible();
    },
  );

  probar('ofrece un destino real para conocer el proyecto', () => {
    representar(<PaginaInicio />);

    esperar(pantalla.getByRole('link', { name: 'Conoce el proyecto' })).toHaveAttribute(
      'href',
      'https://github.com/CzruAyna/grano-a-taza',
    );
  });

  probar('permite saltar al contenido principal con teclado', () => {
    representar(<PaginaInicio />);

    const enlace = pantalla.getByRole('link', { name: 'Saltar al contenido' });
    const contenido = pantalla.getByRole('main');
    esperar(enlace).toHaveAttribute('href', `#${contenido.id}`);
    esperar(contenido).toHaveAttribute('tabindex', '-1');
  });
});
