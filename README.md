# CNPJ Value Object

A lightweight, zero-dependency TypeScript library representing the Brazilian CNPJ (company tax ID). It fully supports both the classic **numeric CNPJ** (14 digits) and the new **alphanumeric CNPJ** format (12 alphanumeric characters + 2 numeric digits).

---

## 🏛 Architecture

Rather than treating the CNPJ as a mutable database string, this library implements the CNPJ as a Domain-Driven Design (DDD) **Value Object (VO)**.

### Why a Value Object?
1. **Self-Validation**: A CNPJ object cannot exist in an invalid state without explicitly telling you so. It encapsulates its own validation logic.
2. **Immutability**: Once created, the object state cannot be modified. This prevents accidental data leaks or mutation side-effects.
3. **Value Equality**: Two CNPJ objects are compared by their logical value (`cnpj1.equals(cnpj2)`) rather than their memory reference.

### Why Closure Factories instead of Classes?
We use a **functional closure factory pattern** (`CNPJ.create()`) instead of ES6 classes:
* **Bundle Optimization**: Avoids class boilerplate and compiler-generated prototype helpers, reducing bundle footprint.
* **Prototype Security**: Prevents prototype pollution attacks since the object methods are bound directly to the closure scope.
* **True Encapsulation**: Variables are stored inside the closure scope and are completely inaccessible from the outside, unlike class properties which can be inspected or coerced.

### Instantiation Performance Note
While class instantiation can be slightly faster than closures when creating *millions* of objects sequentially, CNPJs are typically used in forms, page loads, or single database records. Constructing a few instances per page has zero measurable overhead while yielding significantly superior security, typing, and immutability.

### Module Dependency Diagram
```mermaid
graph TD
  Index[cnpj/index.ts] --> Factory[cnpj/factory/index.ts]
  Index --> Utils[cnpj/utils/index.ts]
  Index --> Schemas[cnpj/schemas.ts]
  
  Factory --> Helpers[cnpj/factory/helpers/*]
  Factory --> Constants[cnpj/constants.ts]
  Factory --> Types[cnpj/types.ts]
  
  Utils --> Constants
  Schemas --> Factory
```

---

## ⚡ Performance

* **Zero Dependencies**: Minimize supply-chain security risks and keep bundle sizes small.
* **Pre-Flight Validation Checks**: The Zod schema (`cnpjTransformSchema`) validates input strings first *before* constructing the Value Object. This avoids the garbage collection overhead of instantiating VOs for invalid inputs in form fields.

### Execution Benchmarks
Below are the results of executing 500,000 iterations per scenario on a standard node runtime:

| Benchmark Scenario | Execution Time (500k runs) | Operations / Second |
| :--- | :--- | :--- |
| **`CNPJ.isValid()` (Numeric)** | ~406 ms | **~1,229,000 ops/sec** |
| **`CNPJ.isValid()` (Alphanumeric)** | ~114 ms | **~4,374,000 ops/sec** |
| **`CNPJ.create()` (Numeric VO)** | ~419 ms | **~1,192,000 ops/sec** |
| **`CNPJ.create()` (Alphanumeric VO)** | ~130 ms | **~3,842,000 ops/sec** |
| **`Zod Schema + Transform`** | ~1363 ms | **~366,000 ops/sec** |

To run the benchmark suite locally:
```bash
npm run benchmark
```

---

## 📥 Installation

### Option A — npm package
```bash
npm install cnpj-vo
# optional, only for the Zod schema (cnpj-vo/zod):
npm install zod
```
Subpath exports: `cnpj-vo` (VO), `cnpj-vo/utils` (string helpers only), `cnpj-vo/zod` (schema; `zod` is an optional peer dependency).

### Option B — copy the source (shadcn-style)
```bash
npx cnpj-vo add                  # interactive picker (in a terminal)
npx cnpj-vo add utils            # constants + format/isFormatted/maskInput/normalize
npx cnpj-vo add core             # types + factories (also adds utils)
npx cnpj-vo add zod              # schemas.ts (also adds core + utils)
npx cnpj-vo add all docs         # everything, plus the optional AGENTS.md guide
npx cnpj-vo status [--check]     # installed modules and local changes (--check: exit 1 on divergence)
npx cnpj-vo update               # re-sync installed modules with the package
npx cnpj-vo list
```
Options: `--dir <path>` (default `src/domain/cnpj`), `--force`, `--yes`, `--dry-run`, `--diff`, `--quiet`, `--lang en|pt`, `--help`, `--version`.

* Files identical to the package are left untouched; files you modified are **kept** unless `--force` is used (it asks for confirmation in a terminal; `--yes` skips it). Use `--diff` to preview the differences.
* The generated `index.ts` is rebuilt for the installed modules and its example uses your `tsconfig.json` `paths` alias when one matches. Delete its first line (`// @generated`) to keep your own edits.
* When `zod` is needed and missing, the CLI suggests the install command for your package manager (npm, pnpm, yarn or bun).
* The output language follows `LANG` (`pt*` → Portuguese); override with `--lang`.

---

## 🚀 Usage Guide

The unified `CNPJ` entry point exports all creation factories and utility functions.

### 1. Creating Value Objects

```typescript
import { CNPJ } from 'cnpj-vo'

// 1. Instantiating a valid numeric CNPJ
const numericCnpj = CNPJ.create('11.222.333/0001-81')
console.log(numericCnpj.isValid())     // true
console.log(numericCnpj.getType())     // 'numeric'
console.log(numericCnpj.getValue())    // '11222333000181'

// 2. Instantiating a valid alphanumeric CNPJ
const alphaCnpj = CNPJ.create('AB.12C.345/D678-90')
console.log(alphaCnpj.isValid())        // true
console.log(alphaCnpj.getType())        // 'alphanumeric'
console.log(alphaCnpj.getFormatted())   // 'AB.12C.345/D678-90'

// 3. Deserializing from unknown inputs (localStorage, API JSON payload, etc)
const fromStorage = CNPJ.fromUnknown(localStorage.getItem('saved_cnpj'))

// 4. Default Empty Initialization
const empty = CNPJ.empty()
console.log(empty.isEmpty())            // true
console.log(empty.isValid())            // false
```

### 2. Frontend Integration (React + React Hook Form)

Use the progressive masking utility (`CNPJ.maskInput`) for real-time form inputs, keeping user formatting intuitive.

```tsx
import React, { useState } from 'react'
import { CNPJ } from 'cnpj-vo'

export function CNPJInputField() {
  const [inputValue, setInputValue] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Automatically apply masks (e.g. "12.345.678/...") as they type
    const masked = CNPJ.maskInput(e.target.value)
    setInputValue(masked)
  }

  return (
    <input 
      type="text" 
      value={inputValue} 
      onChange={handleChange} 
      placeholder="00.000.000/0001-00 or AB.12C.345/D678-90"
    />
  )
}
```

### 3. Backend Integration (API Route Validation)

Normalize inputs before writing them to the database, ensuring clean formatting across records.

```typescript
import express from 'express'
import { CNPJ } from 'cnpj-vo'

const app = express()

app.post('/api/companies', (req, res) => {
  const { taxId } = req.body
  const cnpj = CNPJ.create(taxId)

  if (!cnpj.isValid()) {
    return res.status(400).json({ error: 'Invalid CNPJ format' })
  }

  // Write clean, normalized 14-char value directly to the DB
  const cleanDbValue = cnpj.getValue()
  // Save to database...

  return res.status(200).json({ success: true })
})
```

---

## 🔗 Integrations

### Zod Schema Transformation
The library includes a pre-built Zod schema transformation helper `cnpjTransformSchema` to validate and parse strings into full `CNPJ` Value Objects.

```typescript
import { z } from 'zod'
import { cnpjTransformSchema } from 'cnpj-vo/zod'

const registerCompanySchema = z.object({
  name: z.string().min(3),
  // Automatically transforms raw strings to full CNPJ Value Objects
  cnpj: cnpjTransformSchema('Invalid CNPJ company ID')
})

const parsed = registerCompanySchema.parse({
  name: 'Google Brazil',
  cnpj: '11.222.333/0001-81'
})

console.log(parsed.cnpj.isValid()) // true
console.log(parsed.cnpj.getFormatted()) // '11.222.333/0001-81'
```

#### Handling Optional / Not-Required Fields
Use the `notRequired` parameter to permit empty strings, `null`, or `undefined` values. Instead of throwing a validation error, they will be transformed into an empty CNPJ Value Object (`CNPJ.empty()`):

```typescript
const optionalSchema = z.object({
  cnpj: cnpjTransformSchema('Invalid CNPJ', { notRequired: true })
})

const parsedEmpty = optionalSchema.parse({ cnpj: '' })
console.log(parsedEmpty.cnpj.isEmpty()) // true
console.log(parsedEmpty.cnpj.isValid()) // false (but parsing succeeded!)
```

---

## 🧪 Testing

The library is fully tested using Jest. We maintain **100% line coverage** across the source modules.

To execute tests and view coverage metrics:
```bash
npm test -- --coverage
```

### Modular Test Layout
Unit tests are modularized to match implementation files:
* `__tests__/factory/createCNPJ.test.ts` (VO validations and states)
* `__tests__/factory/fromUnknown.test.ts` (Serialization rules)
* `__tests__/factory/isCNPJ.test.ts` (Branded type guards)
* `__tests__/factory/isValidCNPJ.test.ts` (Quick boolean checks)
* `__tests__/schemas.test.ts` (Zod schemas and transformations)
* `__tests__/utilities.test.ts` (Pure string utilities)

---

## 🔍 Troubleshooting

* **My Numeric CNPJ is failing validation, but it has 14 digits!**
  * Check the mod-11 DVs (last 2 digits). An all-numeric input *must* satisfy Receita Federal's checksum logic. It will not fall back to alphanumeric format rules.
* **Why did `.getFormatted()` return an empty string `""`?**
  * Formatting operations only apply to **valid** CNPJs. If the CNPJ is invalid, it returns `""` to prevent invalid formatted data leaks in UI grids.
* **My bundler fails when copying files directly!**
  * If using `npx cnpj-vo add` to copy the files directly into your source folder, ensure your TypeScript configurations (`tsconfig.json`) support resolving nested paths recursively.
