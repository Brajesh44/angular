# MyAngulerProject

# Angular Application Execution Flow (`ng serve`)

```text
CLI COMMAND
ng serve
        ↓
Angular CLI (@angular/cli)
CLI bootstrap & internal commands
        ↓
Configuration Files
Read angular.json / package.json / tsconfig.json
        ↓
angular.json
Resolve "serve" target
→ @angular-devkit/build-angular:dev-server
        ↓
Webpack (Generated Internally)
Auto-generate build configuration
        ↓
*.ts files
TypeScript → JavaScript (JIT compilation)
Example: main.ts, app.component.ts, etc.
        ↓
In-Memory Bundles
runtime.js | main.js | polyfills.js
        ↓
Dev Server
Node.js + Webpack Dev Server
        ↓
index.html
Browser requests application shell
        ↓
index.html
Loads JS bundles: runtime.js & main.js
        ↓
main.ts
Application entry point executes
        ↓
main.ts Imports
• app.component.ts → Root Component
• app.config.ts    → ApplicationConfig
• app.routes.ts    → Routing
        ↓
bootstrapApplication(AppComponent, config)
        ↓
Angular Runtime
Framework initialization
        ↓
Dependency Injection (ROOT)
Root Injector created
        ↓
app.config.ts
Providers registered
• provideHttpClient()
• provideBrowserGlobalErrorListeners()
• provideRouter(routes)
        ↓
app.routes.ts
Router initialized
'' → redirectTo 'products'
'products' → ProductComponent
        ↓
app.component.ts
Root Component instantiated
        ↓
app.component.html
<router-outlet> placeholder rendered
        ↓
Router INITIAL NAVIGATION
URL evaluation begins
        ↓
app.routes.ts
URL = '/'
→ redirectTo 'products'
→ URL becomes '/products'
→ ProductComponent matched
        ↓
router-outlet
Component activation
        ↓
ProductComponent.ts
Child Injector created (Component-level DI)
        ↓
Constructor executed
        ↓
Dependency Injection completed
        ↓
@Input() values assigned
        ↓
ngOnInit() executed
• API calls
• Initialization logic
• Router params
        ↓
product.component.html / .css
Component template loaded
        ↓
Change Detection Engine
First change detection cycle
        ↓
router-outlet
ProductComponent rendered
        ↓
Browser DOM
Final rendered UI
```

---

## Key Notes

* `ng serve` runs **only in memory** (no physical JS files generated)
* Node.js is used for **build & dev server**, not for rendering
* Browser executes **compiled JavaScript**, not TypeScript
* DOM rendering is handled by the browser after Angular bootstraps

---

## One-line Summary

> `ng serve` compiles TypeScript in memory, starts a dev server, bootstraps Angular via `main.ts`, initializes DI & routing, and finally renders components into the browser DOM.

#### hierarchical dependency injection system 
Platform Injector (1)
↓
Root Injector (1 app)
├── Lazy Injector (AdminModule)
│     ├─ AdminService1
│     └─ AdminService2
├── Lazy Injector (ReportsModule)
│     └─ ReportService
├── Lazy Injector (SettingsModule)
│     └─ SettingsService
└── Component Injectors (many)

### Common @Component Metadata Properties

| Property          | Type     | Description                                                |
|-------------------|----------|------------------------------------------------------------|
| `selector`        | string   | The CSS selector for this component (`<app-demo>`)         |
| `template`        | string   | Inline HTML template                                       |
| `templateUrl`     | string   | External HTML file                                         |
| `styleUrls`       | string[] | External CSS/SCSS files                                    |
| `styles`          | string[] | Inline styles                                              |
| `changeDetection` | enum     | `Default` or `OnPush`                                      |
| `providers`       | array    | Services available only to this component and its children |
| `animations`      | array    | Angular animations                                         |
| `encapsulation`   | enum     | `Emulated`, `None`, or `ShadowDom`                         |
| `interpolation`   | array    | Customize interpolation symbols, e.g., `[['{{', '}}']]`    |

### How Angular Can Do “Parallel / Concurrent” Work
| Concept                           | How it works                                         | Use in Angular                                           |
|-----------------------------------|------------------------------------------------------|----------------------------------------------------------|
| **Async / Promise / async-await** | Non-blocking tasks, executes in **microtasks queue** | HTTP calls, timers                                       |
| **Observable / RxJS**             | Streams of async events                              | API calls, user input, state updates (NgRx)              |
| **Web Workers**                   | Actual separate thread for heavy computations        | Background processing (image processing, data crunching) |
| **setTimeout / setInterval**      | Deferred execution                                   | UI updates, polling                                      |
| **Service Workers**               | Browser-level background tasks                       | Caching, push notifications                              |

### Typical “Events” in NgRx Apps
| Browser Event | Example NgRx Action      |
|---------------|--------------------------|
| click         | `loadUsers()`            |
| input         | `filterUsers({ text })`  |
| submit        | `createOrder({ order })` |
| keyup         | `search({ query })`      |
| scroll        | `loadMoreItems()`        |
| custom        | `userLoggedIn({ user })` |

### ✅ Angular CLI Commands
| **Category**    | **Command**                                 | **Purpose**                                                              |
|-----------------|---------------------------------------------|--------------------------------------------------------------------------|
| Project Setup   | `ng new <app-name>`                         | Create a new Angular application                                         |
| Project Setup   | `ng new <app> --standalone`                 | Create app using standalone components                                   |
| Project Setup   | `ng new <app> --routing`                    | Create app with routing                                                  |
| Project Setup   | `ng new <app> --style=scss`                 | Create app using SCSS                                                    |
| Project Setup   | `ng init`                                   | Initialize Angular in existing folder                                    |
| Project Setup   | `ng add <package>`                          | Add and configure Angular-supported packages (Material, NgRx, PWA, etc.) |
| Project Setup   | `ng update`                                 | Check and update Angular dependencies                                    |
| Project Setup   | `ng update @angular/core @angular/cli`      | Update Angular core and CLI                                              |
| Project Setup   | `ng version`                                | Display Angular, CLI, Node versions                                      |
| Run / Build     | `ng serve`                                  | Run app in development mode                                              |
| Run / Build     | `ng serve --open`                           | Open browser automatically                                               |
| Run / Build     | `ng serve --port 4300`                      | Run app on custom port                                                   |
| Run / Build     | `ng serve --configuration=prod`             | Serve production configuration                                           |
| Run / Build     | `ng serve --ssl`                            | Serve app over HTTPS                                                     |
| Run / Build     | `ng build`                                  | Build application                                                        |
| Run / Build     | `ng build --configuration=production`       | Production build                                                         |
| Run / Build     | `ng build --watch`                          | Rebuild on file changes                                                  |
| Run / Build     | `ng build --aot`                            | Ahead-of-Time compilation                                                |
| Run / Build     | `ng build --source-map`                     | Generate source maps                                                     |
| Code Generation | `ng generate component <name>`              | Create component                                                         |
| Code Generation | `ng generate component <name> --standalone` | Create standalone component                                              |
| Code Generation | `ng generate service <name>`                | Create service                                                           |
| Code Generation | `ng generate module <name>`                 | Create module                                                            |
| Code Generation | `ng generate directive <name>`              | Create directive                                                         |
| Code Generation | `ng generate pipe <name>`                   | Create pipe                                                              |
| Code Generation | `ng generate guard <name>`                  | Create route guard                                                       |
| Code Generation | `ng generate interceptor <name>`            | Create HTTP interceptor                                                  |
| Code Generation | `ng generate resolver <name>`               | Create route resolver                                                    |
| Code Generation | `ng generate class <name>`                  | Create class                                                             |
| Code Generation | `ng generate interface <name>`              | Create interface                                                         |
| Code Generation | `ng generate enum <name>`                   | Create enum                                                              |
| Code Generation | `ng generate library <name>`                | Create Angular library                                                   |
| Test / Quality  | `ng test`                                   | Run unit tests                                                           |
| Test / Quality  | `ng test --watch=false`                     | Run unit tests once                                                      |
| Test / Quality  | `ng e2e`                                    | Run end-to-end tests                                                     |
| Test / Quality  | `ng lint`                                   | Run lint & code quality checks                                           |

