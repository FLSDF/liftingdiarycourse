# UI Coding Standards

## Regra Principal

**SOMENTE componentes shadcn/ui são permitidos neste projeto.**

Nenhum componente customizado deve ser criado. Se um elemento de UI é necessário, ele deve vir exclusivamente da biblioteca shadcn/ui.

## O que é permitido

- Componentes instalados via `npx shadcn@latest add <componente>`
- Composição de componentes shadcn/ui existentes para construir layouts
- Estilização via props e variantes disponíveis nos próprios componentes shadcn/ui
- Classes Tailwind CSS aplicadas diretamente aos componentes shadcn/ui via `className`

## O que NÃO é permitido

- Criar arquivos de componentes customizados (ex.: `components/MyButton.tsx`)
- Criar wrappers em torno de componentes shadcn/ui
- Usar elementos HTML brutos (`<button>`, `<input>`, `<div>` como componentes reutilizáveis) fora de páginas/layouts
- Instalar outras bibliotecas de componentes (Radix UI direto, Material UI, Chakra UI, etc.)

## Como adicionar um componente shadcn/ui

```bash
npx shadcn@latest add <nome-do-componente>
```

Os componentes são instalados em `src/components/ui/` e podem ser importados diretamente:

```tsx
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
```

## Formatação de Datas

Toda formatação de datas deve ser feita via **date-fns**. Nenhuma outra biblioteca ou formatação manual é permitida.

### Formato padrão

```
1st Sep 2025
```

### Como formatar

```tsx
import { format } from "date-fns"

format(date, "do MMM yyyy") // "1st Sep 2025"
```

### Instalação

```bash
npm install date-fns
```

## Referência

Catálogo completo de componentes disponíveis: https://ui.shadcn.com/docs/components
