
### 🧩 Angular Reactive Forms – Two Layers

### Reactive Forms in Angular are built in two distinct layers:

1. Core Reactive Forms (Angular Forms API)

###    Mental model (lock this in)

```text
Promise  → single future value
Observable → stream over time
Subject → manually controlled stream

```

## Observables

## 1️⃣ What is an Observable (in Angular)?

```text
An Observable represents a stream of values over time that you can react to.

Not just one value — zero, one, many, or infinite values.
```

## 2️⃣ Why Angular uses Observables everywhere
```text

Angular is event-driven + async by nature:

1. HTTP responses
2. User input (clicks, typing)
3. Route changes
4. WebSocket messages
5. Timers
6. State changes
7. All of these are streams, not single values.
👉 Observables model these perfectly.
```
## Promise
### 1️⃣ What is a Promise (in Angular / JavaScript)?
```text
Simple definition

A Promise represents a single value that will be available in the future (or fail).

It has only one result:
✅ resolved (success)
❌ rejected (error)
That’s it. No stream.
❌ cannot emit again
❌ cannot be cancelled
```
3️⃣ Basic Promise example
```ts
const promise = new Promise<number>((resolve, reject) => {
  setTimeout(() => resolve(10), 1000);
});

promise.then(value => console.log(value));

```
Promise with async / await (most common)

```ts
async loadData() {
  const products = await this.http.get('/api/products').toPromise();
  console.log(products);
}

```

### Key sentence to remember:
```text
1. Promise = future single value
2. Observable = future stream 
```

### 3️⃣ Observable vs Promise (VERY important)
| Feature   | Observable                       | Promise               |
|-----------|----------------------------------|-----------------------|
| Values    | 0 → many                         | Only 1                |
| Lazy      | ✅ (nothing runs until subscribe) | ❌ (runs immediately)  |
| Cancel    | ✅ (unsubscribe)                  | ❌                     |
| retry     | ✅ (yes)                          | ❌                     |
| Operators | map, filter, switchMap…          | ❌                     |
| Stream    | ✅                                | ❌                     |






## Subject in RxJS

### What is a Subject in RxJS?
A subject is an Observable + an Observer at the same time

Meaning:
1. You can subscribe to it (like an Observable)
2. You can push values into it (like an Observer using .next() )

### 🧩 Why do we need Subjects?


