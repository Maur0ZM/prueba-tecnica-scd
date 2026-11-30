# Prueba técnica SCD: CRUD de obras

La aplicación es un CRUD completo de obras. Las obras se manipulan mediante un servicio de Angular (`ObrasServicio`) que consume la API REST de json-server.

En esta aplicación se pueden registrar obras nuevas, editarlas, listarlas, ver su detalle y eliminarlas.

## Tecnologías

| Tecnología  | Versión |
| ----------- | ------- |
| Angular     | 22.3    |
| Bootstrap   | 5.3.9   |
| json-server | 0.17.4  |
| TypeScript  | 6.0     |
| pnpm        | 12.23.0 |

## Cómo levantarlo en local

Los requisitos para poder levantarlo en local son Node.js y pnpm.

Luego de tener estas tecnologías, los pasos a seguir son los siguientes:

### Comandos

#### Terminal 1: API local (json-server)

```bash
git clone https://github.com/Maur0ZM/prueba-tecnica-scd.git
cd prueba-tecnica-scd
pnpm install
pnpm json-server db.json --port 3000
```

La API local queda disponible en `http://localhost:3000/obras`. No cerrar esta terminal.

#### Terminal 2: aplicación Angular

```bash
cd prueba-tecnica-scd
pnpm start
```

El Frontend queda disponible en `http://localhost:4200` en el navegador.

## Modelo de datos

```ts
export interface Obra {
  id: number;
  titulo: string;
  fechaCreacion: string;
  descripcion: string;
  vigente: boolean;
  calificacion: number;
  reproducciones: number;
}
```

### Tipos de dato exigidos

| Campo            | Tipo exigido       | Detalle                                                        |
| ---------------- | ------------------ | -------------------------------------------------------------- |
| `id`             | PK autoincremental | Lo genera json-server al crear (POST)                          |
| `fechaCreacion`  | Fecha              | Se guarda en ISO y se muestra como `dd-MM-yyyy` con `DatePipe` |
| `descripcion`    | Texto (máx. 200)   | Obligatoria, `Validators.maxLength(200)`                       |
| `reproducciones` | Entero             | Obligatorio, solo dígitos (`Validators.pattern`)               |
| `calificacion`   | Decimal            | Obligatoria, entre 1 y 5, con paso de 0.1                      |
| `vigente`        | Booleano           | Checkbox; en la lista se muestra como Sí/No                    |
| `titulo`         | Texto              | Obligatorio, máx. 60 caracteres                                |

## Decisiones técnicas

Se decidió usar la versión 0.17.4 de json-server, porque las versiones más modernas no tienen ids autoincrementales (requisito del enunciado): las versiones más recientes entregan un string aleatorio.

`@Injectable({ providedIn: 'root' })` en vez de `@Service()`, netamente por los requisitos del enunciado, que pide un servicio inyectable que esté disponible en toda la app.

`signal` para obras: Angular 22 es zoneless y no detecta los cambios en las propiedades normales, por lo que cuando se eliminaba una obra se tenía que recargar la página para ver los cambios. Un `signal` avisa a Angular cuando su valor cambia (`.set`), entonces Angular vuelve a dibujar la tabla.

En las validaciones, el máximo de 200 caracteres en la descripción lo exige el enunciado. El rango de 1 a 5 en la calificación (decimal) y reproducciones como entero son decisiones propias para que los datos tengan sentido. El límite del título fue netamente para que no se puedan escribir títulos extensos con más de 60 caracteres.

## Uso de IA

Usé Claude Code como guía de aprendizaje: yo iba escribiendo el código y le preguntaba si estaba bien lo hecho o cómo se podía mejorar. Yo escribí el código y tomé las decisiones correspondientes.

El problema de eliminar una obra y tener que recargar para que la lista se actualizara lo identifiqué, pero no sabía cómo resolverlo. Le pregunté a Claude Code cómo solucionarlo y me explicó que Angular 22 es zoneless, lo que me llevó a la solución con `signal`.

A petición mía, Claude Code pobló el archivo db.json con 12 obras, completó algunos campos del formulario siguiendo el patrón que yo ya había escrito, me dio las tablas de este README y corrigió la ortografía.
