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
| `titulo`         | Texto              | Obligatorio, máx. 80 caracteres                                |

## Decisiones técnicas

<!-- Mauro: escribir aquí -->

## Uso de IA

<!-- Mauro: escribir aquí -->
