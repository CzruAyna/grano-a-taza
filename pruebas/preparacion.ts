import '@testing-library/jest-dom/vitest';
import { cleanup as limpiar } from '@testing-library/react';
import { afterEach as despuesDeCadaPrueba } from 'vitest';

despuesDeCadaPrueba(limpiar);
